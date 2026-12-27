# Testing Suite

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`.

Run `npm test` from the root as an alternative. These tests call [the test API](../shared/links-fixture.js) in memory with Supertest. A mock makes the random link predictable. No real links database is modified.
