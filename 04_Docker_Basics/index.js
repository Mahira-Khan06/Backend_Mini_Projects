const api = require('../shared/api')
const redis = require('../shared/redis')

const { app, start } = api()
const visits = redis()

app.get('/health', async (_req, res) => {
  try {
    await visits.ping()
    res.json({ ok: true })
  } catch {
    res.status(503).json({ ok: false })
  }
})

app.post('/visits', async (_req, res) => {
  try {
    const count = await visits.incr('docker-basics:visits')
    res.status(201).json({ visits: count })
  } catch {
    res.status(503).json({ error: 'Redis unavailable' })
  }
})

const server = start()

for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, async () => {
    server.close(async () => {
      await visits.quit()
      process.exit(0)
    })
  })
}
