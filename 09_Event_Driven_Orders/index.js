const { app, start, z } = require('../shared/api')()
const redis = require('../shared/redis')()
const { accounts, protect } = require('../shared/auth')
accounts(app)
const stream = 'orders19'
app.post('/orders', protect, async (req, res) => {
  const { item } = z.strictObject({ item: z.string().trim().min(1).max(60) }).parse(req.body)
  const id = crypto.randomUUID()
  const owner = req.user.session
  await redis
    .multi()
    .set('order:' + id, JSON.stringify({ owner, item, status: 'pending' }), 'EX', 3600)
    .xadd(stream, 'MAXLEN', '~', 1000, '*', 'id', id)
    .exec()
  res.status(202).json({ id })
})
app.get('/orders/:id', protect, async (req, res) => {
  const order = JSON.parse(await redis.get('order:' + z.uuid().parse(req.params.id)))
  if (!order || order.owner !== req.user.session) return res.sendStatus(404)
  res.json(order)
})
start()
