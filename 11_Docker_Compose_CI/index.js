const { Pool } = require('pg')
const api = require('../shared/api')
const redis = require('../shared/redis')

const { app, start } = api()
const database = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
})
const cache = redis()
let ready = false

async function initializeDatabase() {
  await database.query(`
    CREATE TABLE IF NOT EXISTS visits (
      id INTEGER PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0
    )
  `)
  await database.query(`
    INSERT INTO visits (id, count)
    VALUES (1, 0)
    ON CONFLICT (id) DO NOTHING
  `)
  ready = true
}

app.get('/health', async (_req, res) => {
  try {
    await database.query('SELECT 1')
    await cache.ping()
    res.json({ ok: true })
  } catch {
    res.status(503).json({ ok: false })
  }
})

app.post('/visits', async (_req, res) => {
  if (!ready) return res.status(503).json({ error: 'Database not ready' })

  try {
    const result = await database.query(
      'UPDATE visits SET count = count + 1 WHERE id = 1 RETURNING count',
    )
    await cache.incr('compose-ci:visits')
    res.status(201).json({ visits: result.rows[0].count })
  } catch {
    res.status(503).json({ error: 'Storage unavailable' })
  }
})

initializeDatabase()
  .then(() => start())
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
