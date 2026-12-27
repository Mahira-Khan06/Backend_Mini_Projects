# Docker Basics

From this folder run `docker compose up --build` with Docker Compose v2. The image installs the Node dependencies. You can skip the local npm install for this exercise.

Send `POST http://127.0.0.1:3000/visit` twice. Redis increments a counter. The named volume keeps it across restarts. Run `docker compose down` here to stop both containers.

Alternatively, run `npm ci` and `docker compose up -d redis` from the repository root, then `npm run dev` in this folder to run Node outside Docker.
