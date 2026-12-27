# Rate Limiter Middleware

Run `npm ci` once in the [repository root](../). Use Node.js 24.

Start Redis from the root with `docker compose up -d redis` first. From this folder run `npm run dev`. The local address is `http://127.0.0.1:3000`.

Open `GET /limited` six times within ten seconds. Expect 429 on the sixth call. Wait ten seconds to try again. A Redis sorted set holds timestamps, and one Lua script updates the window per IP.
