# Testing Suite

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`.

Run `npm test` from the root as an alternative. These tests call [project 04](../04_URL_Shortener) in memory with Supertest. A mock makes the random link predictable. No real links database is modified.
