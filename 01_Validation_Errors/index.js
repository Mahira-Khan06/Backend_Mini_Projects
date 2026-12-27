const { app, start, z } = require('../shared/api')()

const notes = []
const schema = z.strictObject({ text: z.string().trim().min(1).max(300) })
function validate(req, res, next) {
  req.body = schema.parse(req.body)
  next()
}
app.get('/notes', (req, res) => {
  const q = String(req.query.q || '').toLowerCase()
  res.json(notes.filter((n) => n.text.toLowerCase().includes(q)))
})
app.post('/notes', validate, (req, res) => {
  if (notes.length >= 500) return res.sendStatus(409)
  const note = { id: crypto.randomUUID(), text: req.body.text }
  notes.push(note)
  res.status(201).json(note)
})
app.use('/notes/:id', (req, res, next) => {
  req.note = notes.find((n) => n.id === req.params.id)
  if (!req.note) return res.status(404).json({ error: 'Note missing' })
  next()
})
app.get('/notes/:id', (req, res) => res.json(req.note))
app.put('/notes/:id', validate, (req, res) => {
  req.note.text = req.body.text
  res.json(req.note)
})
app.delete('/notes/:id', (req, res) => {
  notes.splice(notes.indexOf(req.note), 1)
  res.sendStatus(204)
})
start()
