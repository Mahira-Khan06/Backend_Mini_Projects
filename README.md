# Backend Mini Projects

A collection of focused backend projects built with **Node.js and Express**, exploring API validation, relational databases, distributed systems, performance optimisation and deployment.

The focus is on understanding how backend systems handle real-world challenges, from validating incoming requests and managing database relationships to controlling traffic, monitoring performance and communicating across services.

---

## Projects

### Phase 1: APIs and Databases

| **#** | **Project** | **Description** | **What You Learn** |
| ----- | ----------- | --------------- | ------------------ |
| 01 | [Validation & Errors](./01_Validation_Errors) | Notes API with schema validation and centralised error handling. | Zod, middleware, input validation, consistent error responses |
| 02 | [Blog API Relations](./02_Blog_API_Relations) | Relational API supporting users, posts, comments and likes. | Foreign keys, joins, indexes, pagination, filtering |
| 03 | [SQL Practice](./03_SQL_Practice) | SQL problems solved using a sample dataset. | Window functions, CTEs, EXPLAIN, query optimisation |

### Phase 2: Reliability and Infrastructure

| **#** | **Project** | **Description** | **What You Learn** |
| ----- | ----------- | --------------- | ------------------ |
| 04 | [Docker Basics](./04_Docker_Basics) | Containerised Node.js application running alongside Redis. | Dockerfiles, images, containers, ports, volumes |
| 05 | [Rate Limiter Middleware](./05_Rate_Limiter_Middleware) | Redis-backed sliding window request limiter. | Distributed rate limiting, Redis, Lua, traffic management |
| 06 | [Logging & Monitoring](./06_Logging_Monitoring) | Structured logging with request IDs, health checks and metrics. | Pino, observability, error tracking, system health |
| 07 | [Testing Suite](./07_Testing_Suite) | Integration tests covering successful requests, invalid inputs and error responses. | Jest, Supertest, mocking, test databases |

### Phase 3: Architecture and Performance

| **#** | **Project** | **Description** | **What You Learn** |
| ----- | ----------- | --------------- | ------------------ |
| 08 | [API Gateway](./08_API_Gateway) | Reverse proxy routing requests to two HTTP services. | Request routing, authentication forwarding, service boundaries |
| 09 | [Event-Driven Orders](./09_Event_Driven_Orders) | Order processing through asynchronous events and a background worker. | Redis Streams, message brokers, eventual consistency |
| 10 | [Load Testing & Profiling](./10_Load_Testing_Profiling) | Benchmark API performance before and after database optimisation. | Autocannon, profiling, bottleneck identification, performance tuning |
| 11 | [Docker Compose & CI](./11_Docker_Compose_CI) | Multi-container application with PostgreSQL, Redis and an automated CI pipeline. | Docker Compose, GitHub Actions, continuous integration |

---

## Tech Stack

| **Category** | **Technologies** |
| ------------ | ---------------- |
| Runtime & Framework | Node.js, Express.js |
| Databases | SQLite, PostgreSQL |
| Validation | Zod |
| Authentication | JWT, bcrypt |
| Distributed Systems | Redis, Redis Streams |
| Containerisation | Docker, Docker Compose |
| Logging & Monitoring | Pino |
| Testing | Jest, Supertest |
| Performance Testing | Autocannon |
| Continuous Integration | GitHub Actions |

*The technology stack varies between individual projects.*

---

## Concepts Covered

| **Area** | **Concepts** |
| -------- | ------------ |
| API Design | RESTful architecture, middleware, request validation, error handling |
| Database Management | Relational modelling, joins, indexing, query optimisation |
| Security | Input validation, authentication, parameterised queries, rate limiting |
| Reliability | Error tracking, health checks, automated testing |
| Architecture | API gateways, service communication, event-driven systems |
| Performance | Load testing, profiling, throughput, latency optimisation |
| Infrastructure | Containerisation, persistent volumes, multi-container environments |
| DevOps | Automated testing, continuous integration, environment configuration |

---

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Docker and Docker Compose (where required)
- Redis (where required)

### Installation

```bash
# Clone the repository
git clone https://github.com/Mahira-Khan06/Backend_Mini_Projects.git

# Navigate to the repository
cd Backend_Mini_Projects

# Install dependencies
npm ci

# Open an individual project
cd 01_Validation_Errors

# Start the server
npm run dev
```

The server runs locally at:

```text
http://127.0.0.1:3000
```

### Running Redis

For projects that require Redis, run the following command from the repository root:

```bash
docker compose up -d redis
```

To stop the containers:

```bash
docker compose down
```

Each project contains its own `README.md` with setup instructions, API endpoints, example requests and concepts covered.

---

## Repository Structure

```text
Backend_Mini_Projects/
├── 01_Validation_Errors/
├── 02_Blog_API_Relations/
├── 03_SQL_Practice/
├── 04_Docker_Basics/
├── 05_Rate_Limiter_Middleware/
├── 06_Logging_Monitoring/
├── 07_Testing_Suite/
├── 08_API_Gateway/
├── 09_Event_Driven_Orders/
├── 10_Load_Testing_Profiling/
├── 11_Docker_Compose_CI/
├── shared/
├── .github/
│   └── workflows/
├── .dockerignore
├── .gitignore
├── compose.yaml
├── package.json
├── package-lock.json
├── smoke.js
└── README.md
```

---

## Testing and Performance

Run the integration tests:

```bash
npm test
```

Check dependencies for known vulnerabilities:

```bash
npm audit
```

The load testing project includes a comparative analysis of database performance before and after indexing.

[View Benchmark Results](./10_Load_Testing_Profiling/RESULTS.md)

---

## Related Repositories

- [Backend Integrations](https://github.com/Mahira-Khan06/Backend-Integrations) — Third-party services, payments, authentication, cloud storage, Firebase, Supabase and AI integrations.
- [URL Shortener](https://github.com/Mahira-Khan06/url-shortener) — Dedicated URL shortening project.

---

## Goals

- Develop a strong understanding of backend architecture and system design.
- Write clean, modular, maintainable and testable APIs.
- Understand database relationships and query optimisation.
- Implement reliable communication between backend services.
- Explore performance bottlenecks through measurable benchmarks.
- Build practical experience with containerisation and continuous integration.
- Apply secure development practices throughout the backend development lifecycle.