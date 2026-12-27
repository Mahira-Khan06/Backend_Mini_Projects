const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { randomBytes } = require('node:crypto')
const z = require('zod')

const key = randomBytes(32)
const users = new Map()
const credentials = z.strictObject({
  username: z.string().regex(/^[a-z0-9_]{3,24}$/),
  password: z
    .string()
    .min(12)
    .refine((s) => Buffer.byteLength(s) <= 72, 'Maximum 72 bytes'),
})

function token(user) {
  return jwt.sign({ sub: user.username, role: user.role, session: user.session }, key, {
    expiresIn: '10m',
  })
}

function protect(req, res, next) {
  try {
    const value = req.get('authorization') || ''
    if (!value.startsWith('Bearer ')) return res.sendStatus(401)
    req.user = jwt.verify(value.slice(7), key, { algorithms: ['HS256'] })
    next()
  } catch {
    return res.sendStatus(401)
  }
}

function accounts(app, onLogin = () => {}) {
  const dummy = bcrypt.hashSync(randomBytes(24).toString('hex'), 12)
  if (process.env.ADMIN_PASSWORD) {
    const admin = credentials.parse({
      username: 'admin',
      password: process.env.ADMIN_PASSWORD,
    })
    users.set('admin', {
      username: 'admin',
      session: crypto.randomUUID(),
      role: 'admin',
      hash: bcrypt.hashSync(admin.password, 12),
    })
  }
  app.post('/register', async (req, res) => {
    const { username, password } = credentials.parse(req.body)
    const hash = await bcrypt.hash(password, 12)
    if (username === 'admin' || users.has(username) || users.size >= 200)
      return res.sendStatus(409)
    users.set(username, { username, hash, session: crypto.randomUUID(), role: 'user' })
    res.status(201).json({ username })
  })
  app.post('/login', async (req, res) => {
    const { username, password } = credentials.parse(req.body)
    const user = users.get(username)
    const valid = await bcrypt.compare(password, user?.hash || dummy)
    if (!valid || !user) return res.sendStatus(401)
    onLogin(res, user)
    res.json({ token: token(user) })
  })
  app.get('/me', protect, (req, res) => res.json(req.user))
}

module.exports = { accounts, protect, token }
