# Docker Compose & CI

Run `npm ci` once in the [repository root](../). Use Node.js 24.


Set up Docker Compose v2. Copy .env.example to .env **before** running dev. Fill POSTGRES_PASSWORD with a random hex value from `node -p "require('crypto').randomBytes(24).toString('hex')"`.

From this folder run `npm run dev`. Use `GET http://127.0.0.1:3000/health` then `POST /visits`. Postgres keeps a durable count. Redis tracks visits separately until its container is removed. The two writes are independent. Stop with `docker compose down`. Keep the same password for the existing database volume.

[GitHub Actions](../.github/workflows/ci.yml) runs the tests and starts this stack on push and pull request.
