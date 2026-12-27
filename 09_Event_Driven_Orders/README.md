# Event-Driven Orders

Run `npm ci` once in the [repository root](../). Use Node.js 24.

Start Redis from the root with `docker compose up -d redis` first. From this folder run `npm run dev`. The local address is `http://127.0.0.1:3000`.

Start `node worker.js` in a second terminal. [Register and log in](../05_JWT_Auth). Send `POST /orders` with `{"item":"Pen"}` and your bearer token. Check `GET /orders/:id` with that token.

Stop the worker to see pending orders. Restart it to see them become packed. Redis Streams acts as a small event log. One worker saves its cursor after processing. Orders expire after one hour and are scoped to the in-memory account. The stream keeps about 1,000 recent entries.
