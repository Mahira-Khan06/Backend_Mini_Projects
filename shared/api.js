const express = require('express')
const { rateLimit } = require('express-rate-limit')
const z = require('zod')

module.exports = function api({ raw = false, limit = 100 } = {}) {
  const app = express()
  app.use(require('helmet')())
  app.disable('x-powered-by')
  app.use(rateLimit({ windowMs: 60000, limit, standardHeaders: true, legacyHeaders: false }))
  if (!raw) app.use(express.json({ limit: '16kb', inflate: false }))

  function finish() {
    app.use((req, res) => res.status(404).json({ error: 'Route not found' }))
    app.use((err, req, res, next) => {
      if (res.headersSent) return next(err)
      if (err instanceof z.ZodError)
        return res
          .status(400)
          .json({ error: err.issues[0].message, field: err.issues[0].path.join('.') })
      if (err.name === 'MulterError')
        return res.status(400).json({ error: 'Check file size or field size' })
      if (err.status >= 400 && err.status < 500)
        return res.status(err.status).json({ error: 'Invalid request' })
      console.error(err.name)
      res.status(500).json({ error: 'Server error' })
    })
    return app
  }

  function start() {
    const port = Number(process.env.PORT || 3000)
    return finish().listen(port, process.env.HOST_IP || '127.0.0.1', () =>
      console.log('Listening on port', port),
    )
  }

  return { app, start, finish, z }
}
