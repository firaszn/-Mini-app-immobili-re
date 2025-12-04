# Backend (Fastify)

Simple Fastify + TypeScript API for the mini-immobilière.

Run:

1. cd backend
2. npm install
3. npm run dev

API on http://localhost:5000

Endpoints:
- GET /items
- GET /items/:id
- POST /items
- PUT /items/:id
- DELETE /items/:id

Data stored in `data/items.json` for simplicity.

Notes:
- CORS is enabled for development. Adjust origin and host/port in `src/server.ts` or via environment variables if needed.
