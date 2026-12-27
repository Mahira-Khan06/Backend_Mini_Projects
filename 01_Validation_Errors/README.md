# Validation & Errors

Run `npm ci` once in the [repository root](../). Use Node.js 24.

From this folder run `npm run dev`. The local address is `http://127.0.0.1:3000`.

1. Send `POST /notes` with `{"text":"Read about REST"}`. Copy the returned ID.
2. Try `GET /notes?q=read` and `GET /notes/:id`.
3. Use `PUT /notes/:id` with new text, then `DELETE /notes/:id` for a 204.

The array resets on restart. Send a blank text field to see Zod errors formatted by [the global handler](../shared/api.js).
