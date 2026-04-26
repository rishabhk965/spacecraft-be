# spacecraft-be TODO

Backend priorities for turning the current SpaceCraft.ai API from MVP prototype into a safer, more reliable service.

## P0 - Fix Before Any Real User Data

- [ ] Stop returning raw `UserEntity` from auth responses.
  - Why: `UserEntity` includes `passwordHash`, so register/login can leak sensitive data.
  - Start: add safe auth response DTOs and map `{ id, email, name }` explicitly.

- [ ] Require JWT secrets outside local development.
  - Why: hardcoded dev secrets are dangerous if production env is misconfigured.
  - Start: throw during bootstrap when `NODE_ENV=production` and secrets are missing.

- [ ] Replace the current refresh flow with real refresh-token handling.
  - Why: `/auth/refresh` is guarded by the access-token guard, so it does not recover expired access tokens.
  - Start: verify refresh tokens with `JWT_REFRESH_SECRET`, rotate them, and decide where revocation state lives.

- [ ] Make logout meaningful or document it as local-only.
  - Why: current logout returns success but does not revoke tokens.
  - Start: add token/session persistence or remove server-side logout claims.

## P1 - Make the MVP Loop Reliable

- [ ] Add backend e2e tests for the full user journey.
  - Flow: register, login, create space, add furniture, register asset, process scene, apply theme, list recommendations, accept recommendation.

- [ ] Add ownership regression tests.
  - Why: space-scoped data must never be readable or mutable by another user.
  - Cover: spaces, assets, scene versions, recommendations, furniture inputs.

- [ ] Replace fake AI job status with a real job model or remove the job endpoint.
  - Why: `getJobStatus()` always returns `completed`, which makes debugging and UX dishonest.
  - Start: persist job status, failure reason, timestamps, and owning user/space.

- [ ] Convert upload URLs into real signed upload URLs.
  - Why: the current URL is string-built and does not authorize uploads.
  - Start: choose S3/MinIO provider and add a storage adapter.

- [ ] Add `.env.example`.
  - Include: `DATABASE_URL`, `BACKEND_PORT`, `FRONTEND_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `STORAGE_BUCKET`, `STORAGE_ENDPOINT`.

## P2 - Production Readiness

- [ ] Add TypeORM migrations and migration scripts.
  - Why: production deploys need controlled schema changes, not runtime synchronization.
  - Start: add `migration:generate`, `migration:run`, and `migration:revert` scripts.

- [ ] Add a health endpoint.
  - Why: deploys and local setup need a fast way to verify the API is alive.
  - Start: `GET /health` with app status and database connectivity.

- [ ] Add structured request and error logging.
  - Why: debugging production issues from plain exceptions is slow.
  - Start: log request id, user id when available, route, status, duration, and error context.

- [ ] Add rate limiting for auth and expensive AI routes.
  - Why: login and scene processing are abuse-prone.
  - Start: protect `/auth/login`, `/auth/register`, and `/spaces/:id/process`.

- [ ] Decide what to do with `ThemeDefinitionEntity`.
  - Why: themes currently come from in-memory definitions, while the entity is unused.
  - Options: remove the entity, or wire theme definitions into the database with seed data.

## P3 - Product Depth

- [ ] Replace `MockVisionModelService` with a real model adapter behind `VISION_MODEL_PORT`.
  - Why: the port is already there, so this is the natural extension point.

- [ ] Add scene edit validation.
  - Why: object updates should reject impossible positions, invalid scale, invalid material, and unknown object ids.

- [ ] Add undo/history endpoints for scene versions.
  - Why: scene versioning is already the strongest architecture choice. Expose it as product value.

- [ ] Add billing integration beyond free-tier space limits.
  - Why: `BillingService` only enforces a static free limit today.
  - Start: payment provider, subscription webhooks, plan state, and tests.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
