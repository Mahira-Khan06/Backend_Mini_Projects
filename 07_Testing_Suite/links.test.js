process.env.DB_FILE = ':memory:'
jest.mock('node:crypto', () => ({
  ...jest.requireActual('node:crypto'),
  randomBytes: () => Buffer.alloc(9),
}))
const request = require('supertest')
const { app, finish, db } = require('../04_URL_Shortener')
const api = request(finish())
afterAll(() => db.close())
test('create, follow and count a link', async () => {
  const result = await api.post('/links').send({ url: 'https://example.org' }).expect(201)
  expect(result.body.code).toBe('AAAAAAAAAAAA')
  await api.get(result.body.path).expect(302).expect('Location', 'https://example.org/')
  const stats = await api.get('/stats/' + result.body.code).expect(200)
  expect(stats.body.clicks).toBe(1)
})
test('unsupported schemes fail', () =>
  api.post('/links').send({ url: 'file:///example' }).expect(400))
test('missing links return 404', () => api.get('/r/missing').expect(404))
test('malformed JSON returns 400', () => api.post('/links').type('json').send('{').expect(400))
