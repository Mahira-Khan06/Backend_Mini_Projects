const { app, start, z } = require('../shared/api')()
const log = require('pino')()
let requests = 0,
  errors = 0
app.use((req, res, next) => {
  const id = crypto.randomUUID()
  const begin = performance.now()
  res.set('X-Request-ID', id)
  res.on('finish', () => {
    requests++
    if (res.statusCode >= 500) errors++
    log.info({
      id,
      method: req.method,
      route: req.route?.path || 'unknown',
      status: res.statusCode,
      ms: Math.round(performance.now() - begin),
    })
  })
  next()
})
app.get('/health', (req, res) => res.json({ ok: true }))
app.get('/metrics', (req, res) => res.json({ requests, errors, uptime: process.uptime() }))
start()
