const db = require('../shared/redis')()
async function run() {
  let cursor = (await db.get('cursor19')) || '0-0'
  while (true) {
    const [[, events]] = await db.xread('BLOCK', 0, 'COUNT', 10, 'STREAMS', 'orders19', cursor)
    for (const [offset, [, id]] of events) {
      const key = 'order:' + id
      const order = JSON.parse(await db.get(key))
      if (order && order.status === 'pending') {
        order.status = 'packed'
        await db.set(key, JSON.stringify(order), 'XX', 'KEEPTTL')
      }
      await db.set('cursor19', offset)
      cursor = offset
    }
  }
}
run().catch((err) => {
  console.error(err.name)
  process.exit(1)
})
