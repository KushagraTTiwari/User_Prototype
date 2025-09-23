# User Prototype

## Database Schema

This project uses MongoDB with Mongoose. The `User` model stores credentials and basic profile details.

Fields:
- name: required, trimmed, 2–120 chars
- email: required, unique, lowercased, validated
- password: required, hashed (bcrypt), min 8 chars
- phone, address, profile_image: optional profile data
- role: enum ['user','admin']
- isUserVerified: boolean
- is_deleted: soft-delete flag
- created_at, updated_at: managed timestamps

Basic validations and unique index on `email` ensure integrity. Passwords are never stored in plain text.

## API Structure and Design Decisions

Base path: `/api/v1/user`

Routes:
- POST `/new`: register user. Body `{ user: { name, email, password } }`. Returns `{ userData, token }`.
- POST `/login`: authenticate user. Body `{ user: { email, password } }`. Returns `{ user, token }`.
- POST `/list` (auth): paginated list with optional filters. Body `{ pageNum, pageSize, filters }`.
- GET `/:id`: fetch user by id.
- POST `/:id/update`: partial update. Body `{ user: { ...fields } }`.
- POST `/:id/remove`: soft delete.

Design choices:
- Feature-focused routing under `user.routes.js`.
- Handlers in `common/lib/user/userHandler.js` for separation of concerns.
- `BaseHelper` encapsulates Mongoose CRUD logic.
- Consistent response envelope with `status` and `data`.

## Authentication Flow and Security

- Registration: hashes password with bcrypt (`generateHashPassword`) and creates user; issues JWT containing `{ userId, email }`.
- Login: verifies email exists, compares password (`validHashPassword`), issues JWT.
- Protected routes: middleware `protectRoutes.authenticateToken` expects `Authorization: Bearer <token>`, verifies with `JWT_SECRET` and adds `req.user`.

Security measures:
- Password hashing via bcrypt; no plain-text storage.
- JWT signing with secret from config; token verified on protected endpoints.
- Input normalization (email lowercased, trimmed fields) and Mongoose validators.
- CORS configured explicitly and compression enabled.

Recommendations:
- Move `JWT_SECRET` to environment variable only (avoid hard-coded default).
- Add JWT expiry (e.g., 15m) and refresh tokens.
- Rate-limit auth endpoints and add account lockout/slowdown after failures.
- Validate request schemas with a library (e.g., Joi/Zod) and sanitize outputs.

## Error Handling and Invalid Inputs

- Handlers throw string errors; routes catch and respond `500` with `{ status: "ERROR", data: { message } }`.
- Validation helper `createRequestValidator` exists for body/params presence checks.

Improvements suggested:
- Use structured errors with codes and proper HTTP status (400/401/403/404/409/422/500) instead of always 500.
- Centralize error middleware to format `{ status, error: { code, message, details } }`.
- Remove debug logs of sensitive data; never log passwords.

## Scaling and Improvements

- Persistence: ensure proper MongoDB indexes (`email` unique, query fields indexed). Consider sharding if needed.
- Stateless API: JWT allows horizontal scaling behind a load balancer.
- Config: use environment-based config and secrets management (e.g., Vault).
- Observability: add structured logging, request IDs, metrics, and tracing.
- Testing: add unit/integration tests for handlers and routes.
- CI/CD: lint, test, and deploy with environment configs.
- Frontend: store token securely (httpOnly cookies preferred) and handle 401/403 globally.

## Quick Start

Backend
1. Set env vars: `MONGO_URL`, `PORT`, `JWT_SECRET`.
2. Run: `npm i && npm start` from `backend/`.

Frontend
1. Run: `npm i && npm run dev` from `frontend/`.
