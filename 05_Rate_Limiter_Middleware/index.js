const { app, start, z } = require('../shared/api')()
const redis = require('../shared/redis')()
// Keep removal, count and insertion atomic across API instances.
const windowScript = `
local now = tonumber(ARGV[1])
redis.call('ZREMRANGEBYSCORE',KEYS[1],'-inf',now-10000)
if redis.call('ZCARD',KEYS[1])>=5 then return 0 end
redis.call('ZADD',KEYS[1],now,ARGV[2])
redis.call('EXPIRE',KEYS[1],10)
return 1`
async function limit(req, res, next) {
  const ok = await redis.eval(
    windowScript,
    1,
    'limit11:' + req.ip,
    Date.now(),
    crypto.randomUUID(),
  )
  if (!ok) return res.set('Retry-After', '10').sendStatus(429)
  next()
}
app.get('/limited', limit, (req, res) => res.json({ allowed: true }))
start()
