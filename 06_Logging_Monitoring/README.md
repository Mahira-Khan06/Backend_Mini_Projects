# Logging & Monitoring

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`. The local address is `http://127.0.0.1:3000`.

Visit `GET /health` then `GET /metrics`. Match the X-Request-ID response header with the JSON log. The counters measure completed requests reaching the logger. Query strings, bodies and authorization headers stay out of logs.
