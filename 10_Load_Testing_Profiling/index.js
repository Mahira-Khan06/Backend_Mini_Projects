const autocannon = require('autocannon')
process.env.DB_FILE = ':memory:'
const { app, db, finish } = require('../04_URL_Shortener')
// Model the lookup without the primary key, then restore a unique index.
db.exec(`DROP TABLE links;
CREATE TABLE links(code TEXT,url TEXT,clicks INTEGER DEFAULT 0);
WITH RECURSIVE nums(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM nums WHERE i<50000)
INSERT INTO links(code,url) SELECT 'x'||i,'https://example.org' FROM nums;`)
const server = finish().listen(0, '127.0.0.1', async () => {
  try {
    for (const stage of ['before', 'after']) {
      if (stage === 'after') db.exec('CREATE UNIQUE INDEX lookup ON links(code)')
      console.log(
        db.prepare("EXPLAIN QUERY PLAN SELECT * FROM links WHERE code='x50000'").get().detail,
      )
      const url = 'http://127.0.0.1:' + server.address().port + '/stats/x50000'
      const run = await autocannon({ url, connections: 4, duration: 3 })
      if (run.errors || run.non2xx || !run.requests.total) throw Error('Benchmark failed')
      console.log(stage, run.requests.average, 'requests/s', run.latency.average, 'ms')
    }
  } finally {
    server.close()
    db.close()
  }
})
