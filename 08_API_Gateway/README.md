# API Gateway

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`. The local address is `http://127.0.0.1:3000`.

Send the same JSON to `POST /register` and `POST /login`, for example `{"username":"mahi","password":"demo-password-123"}`. Use the returned token as `Authorization: Bearer TOKEN`. Send the bearer token to `GET /profile` and `GET /orders`. Each fixed path forwards authorization to a different loopback HTTP server. Each server verifies the token. All three run in one process.
