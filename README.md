# Backend Mini Projects

A collection of backend mini projects built to learn **Node.js and Express** from the ground up. The repo starts with a server built on Node's raw `http` module and gradually moves through authentication, databases, caching, queues, real-time systems and distributed architecture.

The focus is on learning by building: understanding what frameworks hide, structuring APIs cleanly, and handling the problems real backends face in production.

---

## Projects

### Phase 1: Fundamentals

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 01 | [Hello API](./01_Hello_API) | Server built with Node's raw `http` module, no Express. | Routing, headers, JSON parsing, what frameworks hide |
| 02 | [Notes CRUD](./02_Notes_CRUD) | Express API with an in-memory array. | REST verbs, status codes, params vs query vs body |
| 03 | [Validation & Errors](./03_Validation_Errors) | Zod validation and a global error handler added to the notes API. | Middleware, input validation, consistent error responses |
| 04 | [URL Shortener](./04_URL_Shortener) | Shorten links, redirect and count clicks, stored in a real database. | First DB integration, unique IDs, redirects |

### Phase 2: Auth and Data

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 05 | [JWT Auth](./05_JWT_Auth) | Register, login and protected routes. | bcrypt hashing, JWT, auth middleware |
| 06 | [Refresh Tokens & RBAC](./06_Refresh_Tokens_RBAC) | Refresh token rotation, httpOnly cookies, admin vs user roles. | Secure session handling, role-based access |
| 07 | [Blog API Relations](./07_Blog_API_Relations) | Users, posts, comments and likes. | Joins, foreign keys, indexes, pagination, filtering |
| 08 | [SQL Practice](./08_SQL_Practice) | A folder of `.sql` files solving problems on a sample dataset. | Window functions, CTEs, `EXPLAIN`, query optimisation |
| 09 | [File Upload Service](./09_File_Upload_Service) | Upload endpoint with size and type limits. | Multipart handling, streaming, S3 or disk storage |

### Phase 3: Production Concerns

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 10 | [Docker Basics](./10_Docker_Basics) | Containerise a project and run it with Redis in a container. | Dockerfile, images, ports, volumes |
| 11 | [Rate Limiter Middleware](./11_Rate_Limiter_Middleware) | Token bucket or sliding window backed by Redis. | Redis basics, distributed rate limiting |
| 12 | [Caching Layer](./12_Caching_Layer) | Cache-aside on a slow endpoint. | TTLs, invalidation, benchmarking before and after |
| 13 | [Background Jobs](./13_Background_Jobs) | Queue for emails or image resizing with BullMQ. | Workers, retries, failure handling |
| 14 | [Logging & Monitoring](./14_Logging_Monitoring) | Structured logs, request IDs, health check and metrics. | pino, observability basics |
| 15 | [Testing Suite](./15_Testing_Suite) | Integration tests for an earlier API. | Jest, Supertest, test databases, mocking |

### Phase 4: Real-time and Architecture

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 16 | [WebSocket Chat](./16_WebSocket_Chat) | Chat with rooms, presence and history, plus pub/sub. | WebSockets, Redis pub/sub, connection management |
| 17 | [Webhooks Receiver](./17_Webhooks_Receiver) | Receive Stripe test or GitHub webhooks. | Signature verification, idempotency |
| 18 | [API Gateway](./18_API_Gateway) | Small reverse proxy in front of two tiny services. | Routing, auth forwarding, service boundaries |

### Phase 5: Advanced

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 19 | [Event-Driven Orders](./19_Event_Driven_Orders) | Two services communicating through a message broker. | RabbitMQ or Kafka-lite, eventual consistency |
| 20 | [Load Testing & Profiling](./20_Load_Testing_Profiling) | Load test an earlier API, find the bottleneck, fix it and write up the results. | k6 or autocannon, profiling, performance tuning |

### Bonus

| #  | Project | Description | What You Learn |
|----|---------|-------------|----------------|
| 21 | [Docker Compose & CI](./bonus_21_Docker_Compose_CI) | App + Postgres + Redis in docker-compose, with a GitHub Actions pipeline. | Multi-container setups, CI basics |
| 22 | [GraphQL or gRPC](./bonus_22_GraphQL_or_gRPC) | One small service in either. | Trade-offs against REST |

---

## Tech Stack

Technologies used across the projects include:

- **Node.js** – Runtime, including the raw `http` module
- **Express.js** – Web framework
- **Zod** – Request validation
- **SQL database + SQL** – Relational data, joins, indexes and query tuning
- **JWT + bcrypt** – Authentication and password hashing
- **Redis** – Caching, rate limiting and pub/sub
- **BullMQ** – Background job queues
- **Docker + Docker Compose** – Containerisation and multi-container setups
- **pino** – Structured logging
- **Jest + Supertest** – Integration testing
- **WebSockets** – Real-time communication
- **RabbitMQ / Kafka-lite** – Message brokers
- **k6 / autocannon** – Load testing
- **GitHub Actions** – CI pipeline

*The technology stack varies between individual projects.*

---

## What You'll Learn

| Phase | Focus |
|-------|-------|
| 1. Fundamentals | HTTP, REST, validation, error handling, first database |
| 2. Auth and Data | Hashing, JWT, refresh tokens, RBAC, relations, SQL, file handling |
| 3. Production Concerns | Containers, rate limiting, caching, queues, observability, testing |
| 4. Real-time and Architecture | WebSockets, pub/sub, webhooks, gateways, service boundaries |
| 5. Advanced | Event-driven design, eventual consistency, profiling and performance tuning |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/<your-username>/Backend-Mini-Projects.git

# Open a project
cd Backend-Mini-Projects/02_Notes_CRUD

# Install dependencies
npm install

# Add environment variables (where needed)
cp .env.example .env

# Start the server
npm run dev
```

Each project contains its own `README.md` with endpoints, setup notes and what was learned.

---

## Repository Structure

```
Backend-Mini-Projects/
├── 01_Hello_API/
├── 02_Notes_CRUD/
├── ...
├── 20_Load_Testing_Profiling/
├── bonus_21_Docker_Compose_CI/
├── bonus_22_GraphQL_or_gRPC/
└── README.md
```

---

## Goals

- Build a strong foundation in Node.js and Express, starting below the framework
- Write clean, well-structured and testable APIs
- Learn the production concerns that separate a demo from a real backend
