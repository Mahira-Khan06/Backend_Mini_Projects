# Looking up one link among 50,000

Autocannon sent four concurrent requests for three seconds per case to the same Express route, using Node 24 and in-memory SQLite. The benchmark lifts the normal local request limit for the test process.

| SQLite plan | Requests per second | Mean latency |
|---|---:|---:|
| Table scan | 372.67 | 10.22 ms |
| Unique index lookup | 4,186.34 | 0.33 ms |

EXPLAIN QUERY PLAN showed a full scan for every request without the index. The unique index lets SQLite look up a code directly. The shared test API uses a primary key for this reason. The benchmark removes it only in its own temporary database.

This single local comparison runs the indexed case second, so warm-up may contribute. Results vary by machine.
