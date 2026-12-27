const { spawn, execFileSync } = require('node:child_process')
const assert = require('node:assert/strict')
const { setTimeout: wait } = require('node:timers/promises')
const root = __dirname
let base, token
async function call(path, data, status = 200, method = data ? 'POST' : 'GET') {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.authorization = 'Bearer ' + token
  const res = await fetch(base + path, {
    method,
    headers,
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(4000),
  })
  assert.equal(res.status, status, path + ' returned ' + res.status)
  if (res.headers.get('content-type')?.includes('json')) return res.json()
}
async function check(n) {
  const dir = root + '/' + n
  const file = dir + '/index.js'
  if (n === '03_SQL_Practice') return execFileSync(process.execPath, [file], { cwd: dir })
  const env = { ...process.env, HOST_IP: '127.0.0.1', PORT: '140' + n.slice(0, 2) }
  base = 'http://127.0.0.1:' + env.PORT
  token = null
  const child = spawn(process.execPath, [file], {
    cwd: dir,
    env,
    stdio: ['ignore', 'ignore', 'inherit'],
  })
  try {
    for (let i = 0; i < 100; i++) {
      if (child.exitCode !== null) throw Error(dir + ' exited')
      try {
        await fetch(base + '/ready', { signal: AbortSignal.timeout(300) })
        break
      } catch {
        await wait(50)
      }
    }
    if (n === '01_Validation_Errors') {
      const { id } = await call('/notes', { text: 'demo' }, 201)
      await call('/notes/' + id, { text: 'new' }, 200, 'PUT')
      assert.equal((await call('/notes?q=new')).length, 1)
      await call('/notes/' + id, undefined, 204, 'DELETE')
      await call('/notes/' + id, undefined, 404)
      await call('/notes', { text: ' ' }, 400)
    }
    if (['02_Blog_API_Relations', '08_API_Gateway'].includes(n)) {
      const user = { username: 'mahi', password: crypto.randomUUID() }
      await call('/me', undefined, 401)
      await call('/register', user, 201)
      token = (await call('/login', user)).token
      await call('/me')
    }
    if (n === '02_Blog_API_Relations') {
      await call('/posts', { body: 'Hello' }, 201)
      await call('/posts/1/comments', { body: 'Nice' }, 201)
      for (let i = 0; i < 2; i++) await call('/posts/1/like', {}, 204)
      assert.equal((await call('/posts'))[0].likes, 1)
    }
    if (n === '06_Logging_Monitoring') {
      await call('/health')
      await call('/metrics')
    }
    if (n === '08_API_Gateway') {
      await call('/profile')
      await call('/orders')
    }
  } finally {
    child.kill()
  }
}
async function run() {
  for (const folder of [
    '01_Validation_Errors',
    '02_Blog_API_Relations',
    '03_SQL_Practice',
    '06_Logging_Monitoring',
    '08_API_Gateway',
  ]) {
    await check(folder)
    console.log('Passed', folder)
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
