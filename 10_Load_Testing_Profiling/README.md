# Load Testing & Profiling

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`.

This uses the [in-memory stats route](../shared/links-fixture.js) on a temporary loopback port. Run `node --cpu-prof index.js` to capture a local CPU profile. See [results](RESULTS.md) for measured timings.
