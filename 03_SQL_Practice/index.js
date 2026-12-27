const db = new (require('node:sqlite').DatabaseSync)(':memory:')
const fs = require('node:fs')
for (const file of fs
  .readdirSync('.')
  .filter((n) => n.endsWith('.sql'))
  .sort()) {
  const sql = fs.readFileSync(file, 'utf8')
  console.log(file)
  if (file.startsWith('00') || file.startsWith('04')) db.exec(sql)
  else console.table(db.prepare(sql).all())
}
