const { app, start } = require('../shared/api')()
const { accounts, protect } = require('../shared/auth')

accounts(app)

function service(path, respond) {
  const api = require('express')()
  api.get('/', protect, (req, res) => res.json(respond(req.user)))
  const server = api.listen(0, '127.0.0.1')
  app.get(path, protect, async (req, res) => {
    const url = 'http://127.0.0.1:' + server.address().port + '/'
    const upstream = await fetch(url, {
      headers: { authorization: req.get('authorization') },
      redirect: 'error',
      signal: AbortSignal.timeout(2000),
    })
    if (!upstream.ok) return res.sendStatus(502)
    res.json(await upstream.json())
  })
}

service('/profile', (user) => ({ username: user.sub }))
service('/orders', (user) => ({ owner: user.sub, orders: [] }))
start()
