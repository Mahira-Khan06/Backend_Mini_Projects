const { app, start, z } = require('../shared/api')()
const redis = require('../shared/redis')()
app.post('/visit', async (req, res) =>
  res.json({ visits: await redis.incr('lesson10:visits') }),
)
start()
