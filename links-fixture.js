// In-memory Express routes for the integration tests and local benchmark only.
const { DatabaseSync } = require('node:sqlite')
const { randomBytes } = require('node:crypto')
const { app, z, finish } = require('./shared/api')({
  limit: 1000000,
})

const db = new DatabaseSync(':memory:')
db.exec(
  'CREATE TABLE IF NOT EXISTS links(code TEXT PRIMARY KEY,url TEXT,clicks INTEGER DEFAULT 0)',
)
app.post('/links', (req, res) => {
  const { url } = z.strictObject({ url: z.string().max(2048).url() }).parse(req.body)
  const target = new URL(url)
  if (!['https:', 'http:'].includes(target.protocol) || target.username || target.password)
    return res.sendStatus(400)
  const code = randomBytes(9).toString('base64url')
  db.prepare('INSERT INTO links(code,url) VALUES(?,?)').run(code, target.href)
  res.status(201).json({ code, path: '/r/' + code })
})
app.get('/stats/:code', (req, res) => {
  const row = db.prepare('SELECT * FROM links WHERE code=?').get(req.params.code)
  if (!row) return res.sendStatus(404)
  res.json(row)
})
app.get('/r/:code', (req, res) => {
  const row = db
    .prepare('UPDATE links SET clicks=clicks+1 WHERE code=? RETURNING url')
    .get(req.params.code)
  if (!row) return res.sendStatus(404)
  res.redirect(row.url)
})
module.exports = { finish, db }
