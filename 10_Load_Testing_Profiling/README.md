# Load Testing & Profiling

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`.

This uses the [04 stats route](../04_URL_Shortener) on a temporary loopback port. Run `node --cpu-prof index.js` to capture a local CPU profile. See [results](RESULTS.md) for measured timings.
