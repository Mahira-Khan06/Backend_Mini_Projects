const { app, start, z } = require('../shared/api')()
const redis = require('../shared/redis')()
const { Pool } = require('pg')
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3000,
})
pool.on('error', (err) => console.error(err.name))
app.get('/health', async (req, res) => {
  await pool.query('SELECT 1')
  await redis.ping()
  res.json({ ok: true })
})
app.post('/visits', async (req, res) => {
  const { rows } = await pool.query('UPDATE visits SET n=n+1 WHERE id=1 RETURNING n')
  const recent = await redis.incr('lesson21:visits')
  res.json({ persisted: rows[0].n, redis: recent })
})
async function boot() {
  await pool.query('CREATE TABLE IF NOT EXISTS visits(id int PRIMARY KEY,n int NOT NULL)')
  await pool.query('INSERT INTO visits VALUES(1,0) ON CONFLICT DO NOTHING')
  start()
}
boot().catch((err) => {
  console.error(err.name)
  process.exit(1)
})
