const { spawn, execFileSync } = require('node:child_process')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const { setTimeout: wait } = require('node:timers/promises')
const root = __dirname
const temp = fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(), 'lesson-'))
const secret = crypto.randomUUID()
const env = {
  ...process.env,
  WEBHOOK_SECRET: secret,
  DB_FILE: ':memory:',
  HOST_IP: '127.0.0.1',
}
let base, token, cookie
async function call(path, data, status = 200, method = data ? 'POST' : 'GET', extra = {}) {
  const headers = { 'Content-Type': 'application/json', ...extra }
  if (token) headers.authorization = 'Bearer ' + token
  const res = await fetch(base + path, {
    method,
    headers,
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(4000),
  })
  assert.equal(res.status, status, path + ' returned ' + res.status)
  if (res.headers.has('set-cookie')) cookie = res.headers.get('set-cookie').split(';')[0]
  if (res.headers.get('content-type')?.includes('json')) return res.json()
}
async function check(n) {
  const dir = fs
    .readdirSync(root)
    .find((s) => s.startsWith((n > 20 ? 'bonus_' : '') + String(n).padStart(2, '0') + '_'))
  const file = root + '/' + dir + '/index.js'
  if (n === 8) return execFileSync(process.execPath, [file], { cwd: dir })
  env.PORT = String(14000 + n)
  base = 'http://127.0.0.1:' + env.PORT
  token = cookie = null
  const child = spawn(process.execPath, [file], {
    cwd: n === 7 ? dir : temp,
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
    if (n === 1) {
      await call('/')
      await call('/hello', { name: 'Mahi' })
      await call('/hello', { name: 4 }, 400)
    }
    if (n === 2 || n === 3) {
      const { id } = await call('/notes', { text: 'demo' }, 201)
      await call('/notes/' + id, { text: 'new' }, 200, 'PUT')
      assert.equal((await call('/notes?q=new')).length, 1)
      await call('/notes/' + id, undefined, 204, 'DELETE')
      await call('/notes/' + id, undefined, 404)
      await call('/notes', { text: ' ' }, 400)
    }
    if ([5, 6, 7, 18, 19].includes(n)) {
      const user = { username: 'mahi', password: crypto.randomUUID() }
      await call('/me', undefined, 401)
      await call('/register', user, 201)
      token = (await call('/login', user)).token
      await call('/me')
    }
    if (n === 6) {
      await call('/admin', undefined, 403)
      const headers = { cookie, 'X-Session': '1' }
      await call('/session/refresh', {}, 200, 'POST', headers)
      await call('/session/refresh', {}, 401, 'POST', headers)
      await call('/session/logout', {}, 204, 'POST', { cookie, 'X-Session': '1' })
    }
    if (n === 7) {
      await call('/posts', { body: 'Hello' }, 201)
      await call('/posts/1/comments', { body: 'Nice' }, 201)
      for (let i = 0; i < 2; i++) await call('/posts/1/like', {}, 204)
      assert.equal((await call('/posts'))[0].likes, 1)
    }
    if (n === 9) {
      const png = await require('sharp')({
        create: { width: 2, height: 2, channels: 3, background: 'red' },
      })
        .png()
        .toBuffer()
      for (const bytes of [png, 'invalid']) {
        const form = new FormData()
        form.append('image', new Blob([bytes], { type: 'image/png' }), 'example.png')
        assert.equal(
          (await fetch(base + '/upload', { method: 'POST', body: form })).status,
          bytes === png ? 201 : 415,
        )
      }
    }
    if (n === 14) {
      await call('/health')
      await call('/metrics')
    }
    if (n === 17) {
      const signature = require('node:crypto')
        .createHmac('sha256', secret)
        .update('{}')
        .digest('hex')
      await call('/github', {}, 401)
      for (const duplicate of [false, true])
        assert.equal(
          (
            await call('/github', {}, 200, 'POST', {
              'X-Hub-Signature-256': 'sha256=' + signature,
            })
          ).duplicate,
          duplicate,
        )
    }
    if (n === 18) {
      await call('/profile')
      await call('/orders')
    }
    if (n === 22)
      assert.equal(
        (await call('/graphql', { query: '{ books { title } }' })).data.books.length,
        2,
      )
  } finally {
    child.kill()
  }
}
async function run() {
  try {
    for (const n of [1, 2, 3, 5, 6, 7, 8, 9, 14, 17, 18, 22]) {
      await check(n)
      console.log('Passed', n)
    }
  } finally {
    fs.rmSync(temp, { recursive: true, force: true, maxRetries: 5 })
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
