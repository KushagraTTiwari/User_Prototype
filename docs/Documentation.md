# System Documentation

## API Structure and Design Decisions

Base path: `/api/v1/user`

Routes
- POST `/new`: register. Body `{ user: { name, email, password } }`. Returns `{ userData, token }`.
  curl --location 'http://localhost:8080/api/v1/user/new' \
--header 'Content-Type: application/json' \
--data-raw '{
    "user": {
        "name": "name",
        "email": "email@example.com",
        "password": "password"
    }
}'

- POST `/login`: login. Body `{ user: { email, password } }`. Returns `{ user, token }`.
  curl --location 'http://localhost:8080/api/v1/user/login' \
--header 'Content-Type: application/json' \
--data-raw '{
    "user": {
        "email": "email@example.com",
        "password": "password"
    }
}'

- POST `/list` (auth): list users with pagination and optional filters.
  curl --location 'http://localhost:8080/api/v1/user/list' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OGQxYWI2MzhmYmY4NmI1MzVjODI5MDMiLCJlbWFpbCI6InZpYmh1MTEyQGV4YW1wbGUuY29tIiwiaWF0IjoxNzU4NTcyNTMzfQ.jnoweROGwdvnyvCpgTrv1dV1u0WQ2YAfeqlbCtg8K6I' \
--data '{
    "pageNum": 1,
    "pageSize": 20,
    "filters": {}
}'

- GET `/:id`: get user by id.
  curl --location '{{url}}/api/v1/user/:user_id' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGE1NGRkOWZiMTA5OTMzZjg4MzY0MDciLCJjb250YWN0X2VtYWlsIjoicmFnaHZlbmRyYS5tb2RhbndhbEBhbnRjcmVhdGl2ZXMuY29tIiwiY29udGFjdF9uYW1lIjoiUmFnaGF2IiwiY29udGFjdF9waG9uZSI6Ijg3NTY4MDk4NzgiLCJpYXQiOjE2ODg1NTUyNzR9.sMRhMGvaYTc1cNEIiuMPvBl1j_VhiKt8mi3gDmQRuLU'

- POST `/:id/update`: update fields. Body `{ user: { ... } }`.
  curl --location '{{url}}/api/v1/user/:user_id/update' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGE1NGRkOWZiMTA5OTMzZjg4MzY0MDciLCJjb250YWN0X2VtYWlsIjoicmFnaHZlbmRyYS5tb2RhbndhbEBhbnRjcmVhdGl2ZXMuY29tIiwiY29udGFjdF9uYW1lIjoiUmFnaGF2IiwiY29udGFjdF9waG9uZSI6Ijg3NTY4MDk4NzgiLCJpYXQiOjE2ODg1NTUyNzR9.sMRhMGvaYTc1cNEIiuMPvBl1j_VhiKt8mi3gDmQRuLU' \
--data '{
    "user" : {
        "contact_name" : "Adirta"
    }
}'

- POST `/:id/remove`: soft delete.
  curl --location --request POST '{{url}}/api/v1/user/:user_id/remove' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NGE1NGRkOWZiMTA5OTMzZjg4MzY0MDciLCJjb250YWN0X2VtYWlsIjoicmFnaHZlbmRyYS5tb2RhbndhbEBhbnRjcmVhdGl2ZXMuY29tIiwiY29udGFjdF9uYW1lIjoiUmFnaGF2IiwiY29udGFjdF9waG9uZSI6Ijg3NTY4MDk4NzgiLCJpYXQiOjE2ODg1NTUyNzR9.sMRhMGvaYTc1cNEIiuMPvBl1j_VhiKt8mi3gDmQRuLU'



Design choices
- Separation of concerns: routes (`server/routes/user.routes.js`) call handlers (`common/lib/user/userHandler.js`).
- Mongoose model in `common/models/user.js` with validations.
- Consistent response envelope `{ status, data }` with constants.
- Middleware for CORS, compression, and JSON parsing.

## Authentication Flow and Security

- Registration: password hashed with bcrypt and stored; JWT token issued with `{ userId, email }`.
- Login: verify user exists and password matches; JWT issued.
- Protected routes: `Authorization: Bearer <token>` header required; middleware verifies using `JWT_SECRET` and sets `req.user`.

Security measures
- Bcrypt password hashing; no plain-text storage.
- JWT signing and verification.
- Email normalization and field trimming; schema validators.

Recommendations
- Move `JWT_SECRET` to env only; add token expiry and refresh tokens.
- Rate limit auth endpoints; add account lockouts or progressive delays.
- Use strict schema validation (Joi/Zod) for inputs.
- Avoid logging sensitive data in errors.

## Error Management and Invalid Inputs

Current behavior
- Routes wrap handlers in try/catch and respond with `500` and `{ status: "ERROR", data: { message } }` on failures.
- Basic presence checks in handlers; optional `createRequestValidator` exists.

Recommended approach
- Use proper HTTP status codes: 400/401/403/404/409/422/500.
- Central error middleware to standardize shape: `{ status, error: { code, message, details } }`.
- Validate request shape per route and return 400/422 on invalid inputs.

## Scaling and Improvements

- Statelessness: JWT enables horizontal scaling behind a load balancer.
- Database: add indexes (email unique, common query fields); consider replicas and sharding as needed.
- Observability: structured logs, request IDs, metrics and tracing.
- Security: secrets management, CSP/helmet, HTTPS everywhere.
- Testing/CI: unit/integration tests, linting, CI pipelines.
- Frontend: prefer httpOnly cookies for tokens; global 401/403 handling.
