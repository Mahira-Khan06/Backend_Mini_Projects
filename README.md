Repo 1: Backend-Mini-Projects

Phase 1: Fundamentals

01_Hello_API: Build a server with Node’s raw http module, no Express. Learn: routing, headers, JSON parsing, what frameworks hide.
02_Notes_CRUD: Express API with an in-memory array. Learn: REST verbs, status codes, params vs query vs body.
03_Validation_Errors: Add Zod validation and a global error handler to the notes API. Learn: middleware, input validation, consistent error responses.
04_URL_Shortener: Shorten links, redirect, and count clicks, stored in a real database. Learn: first DB integration, unique IDs, redirects.

Phase 2: Auth and data

05_JWT_Auth: Register, login, and protected routes. Learn: bcrypt hashing, JWT, auth middleware.
06_Refresh_Tokens_RBAC: Refresh token rotation, httpOnly cookies, and admin vs user roles. Learn: secure session handling, role-based access.
07_Blog_API_Relations: Users, posts, comments, and likes. Learn: joins, foreign keys, indexes, pagination, filtering.
08_SQL_Practice: A folder of .sql files solving problems on a sample dataset. Learn: window functions, CTEs, EXPLAIN, query optimisation.
09_File_Upload_Service: Upload endpoint with size and type limits. Learn: multipart handling, streaming, S3 or disk storage.

Phase 3: Production concerns

10_Docker_Basics: Containerise a project and run it with Redis in a container. Learn: Dockerfile, images, ports, volumes.
11_Rate_Limiter_Middleware: Token bucket or sliding window backed by Redis. Learn: Redis basics, distributed rate limiting.
12_Caching_Layer: Cache-aside on a slow endpoint. Learn: TTLs, invalidation, benchmarking before and after.
13_Background_Jobs: Queue for emails or image resizing with BullMQ. Learn: workers, retries, failure handling.
14_Logging_Monitoring: Structured logs, request IDs, health check, and metrics. Learn: pino, observability basics.
15_Testing_Suite: Integration tests for an earlier API. Learn: Jest, Supertest, test databases, mocking.

Phase 4: Real-time and architecture

16_WebSocket_Chat: Chat with rooms, presence, and history, plus pub/sub. Learn: WebSockets, Redis pub/sub, connection management.
17_Webhooks_Receiver: Receive Stripe test or GitHub webhooks. Learn: signature verification, idempotency.
18_API_Gateway: Small reverse proxy in front of two tiny services. Learn: routing, auth forwarding, service boundaries.

Phase 5: Advanced

19_Event_Driven_Orders: Two services communicating through a message broker. Learn: RabbitMQ or Kafka-lite, eventual consistency.
20_Load_Testing_Profiling: Load test an earlier API, find the bottleneck, fix it, and write up the results. Learn: k6 or autocannon, profiling, performance tuning.
bonus_21_Docker_Compose_CI: App + Postgres + Redis in docker-compose, with a GitHub Actions pipeline. Learn: multi-container setups, CI basics.
bonus_22_GraphQL_or_gRPC: One small service in either. Learn: tradeoffs against REST.