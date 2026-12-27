const { DatabaseSync } = require('node:sqlite')
const { app, start, z } = require('../shared/api')()

const db = new DatabaseSync(':memory:')
db.exec(require('node:fs').readFileSync('schema.sql', 'utf8'))
require('../shared/auth').accounts(app)
app.get('/posts', (req, res) => {
  const { page, author } = z
    .object({
      page: z.coerce.number().int().min(1).max(1000).default(1),
      author: z.string().max(24).optional(),
    })
    .parse(req.query)
  res.json(
    db
      .prepare(
        `SELECT p.*,u.name,
(SELECT count(*) FROM likes WHERE post=p.id) AS likes
FROM posts p JOIN users u ON u.id=p.author
WHERE (? IS NULL OR u.name=?) ORDER BY p.id DESC LIMIT 10 OFFSET ?`,
      )
      .all(author ?? null, author ?? null, (page - 1) * 10),
  )
})
app.get('/posts/:id/comments', (req, res) => {
  res.json(
    db
      .prepare(
        'SELECT name,body FROM comments JOIN users ON users.id=comments.author WHERE post=? ORDER BY comments.id DESC LIMIT 50',
      )
      .all(req.params.id),
  )
})
app.use(require('../shared/auth').protect)
app.use((req, res, next) => {
  db.prepare('INSERT OR IGNORE INTO users(name) VALUES(?)').run(req.user.sub)
  req.uid = db.prepare('SELECT id FROM users WHERE name=?').get(req.user.sub).id
  next()
})
const body = z.strictObject({ body: z.string().trim().min(1).max(500) })
app.post('/posts', (req, res) => {
  const result = db
    .prepare('INSERT INTO posts(author,body) VALUES(?,?)')
    .run(req.uid, body.parse(req.body).body)
  res.status(201).json({ id: result.lastInsertRowid })
})
app.use('/posts/:id', (req, res, next) => {
  if (!db.prepare('SELECT id FROM posts WHERE id=?').get(req.params.id))
    return res.sendStatus(404)
  next()
})
app.post('/posts/:id/comments', (req, res) => {
  db.prepare('INSERT INTO comments(post,author,body) VALUES(?,?,?)').run(
    req.params.id,
    req.uid,
    body.parse(req.body).body,
  )
  res.sendStatus(201)
})
app.post('/posts/:id/like', (req, res) => {
  db.prepare('INSERT OR IGNORE INTO likes VALUES(?,?)').run(req.params.id, req.uid)
  res.sendStatus(204)
})
start()
