# spacecraft-be

NestJS backend API for SpaceCraft.ai. It owns users, auth, spaces, assets, scene versions, themes, recommendations, billing limits, and the AI scene-generation pipeline.

The backend is a strong MVP API, not production-ready yet. The product loop works with mock AI and metadata-only uploads.

## Stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js, TypeScript |
| Framework | NestJS 11 |
| HTTP adapter | Express |
| Database | PostgreSQL |
| ORM | TypeORM |
| Auth | JWT, bcryptjs |
| API docs | Swagger at `/docs` |
| Tests | Jest, ts-jest |

## Architecture

```text
spacecraft-be/
src/
  app.module.ts
  main.ts
  common/
    dto/
    interfaces/
  database/
    entities/
  modules/
    ai-pipeline/
    assets/
    auth/
    billing/
    recommendations/
    scene/
    spaces/
    themes/
    users/
```

The system is organized as feature modules. Controllers stay thin, services hold domain logic, and TypeORM entities live in `src/database/entities`.

```text
Client
  |
  v
NestJS controllers
  |
  v
Feature services
  |
  v
TypeORM repositories
  |
  v
PostgreSQL
```

## Core Modules

| Module | Purpose |
| --- | --- |
| `AuthModule` | Register, login, refresh, logout, current user. |
| `UsersModule` | User creation and subscription lookup. |
| `BillingModule` | Free-tier space limit enforcement. |
| `SpacesModule` | Space CRUD and furniture inputs. |
| `AssetsModule` | Upload URL creation, asset completion, asset listing. |
| `AiPipelineModule` | Mock vision analysis and scene-version creation. |
| `SceneModule` | Latest scene, scene versions, object updates, theme application. |
| `ThemesModule` | In-memory design themes and theme application engine. |
| `RecommendationsModule` | Recommendation generation, accept, reject. |

## Data Model

| Entity | Role |
| --- | --- |
| `UserEntity` | Account record with email, name, and password hash. |
| `SubscriptionEntity` | User subscription tier and status. |
| `SpaceEntity` | User-owned design workspace. |
| `SpaceAssetEntity` | Room image or asset metadata. |
| `FurnitureInputEntity` | User-provided furniture hints. |
| `SceneVersionEntity` | Versioned scene JSON. |
| `RecommendationEntity` | Generated recommendation and status. |
| `ThemeDefinitionEntity` | Defined, but currently not wired into the running theme system. |

The most important model is `SceneVersionEntity`. AI generation, theme application, user edits, and accepted recommendations create new scene versions instead of mutating one scene in place.

## Environment Variables

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `DATABASE_URL` | Recommended | `postgres://spacecraft:spacecraft@localhost:5432/spacecraft_ai` | PostgreSQL connection string. |
| `BACKEND_PORT` | No | `4000` | HTTP port. |
| `FRONTEND_URL` | No | `http://localhost:3000` | Allowed CORS origin. |
| `NODE_ENV` | No | unset | `production` disables TypeORM synchronize. |
| `JWT_ACCESS_SECRET` | Production yes | `dev-access-secret` | Must be set outside local development. |
| `JWT_REFRESH_SECRET` | Production yes | `dev-refresh-secret` | Must be set outside local development. |
| `STORAGE_BUCKET` | No | `spacecraft-assets` | Used to construct upload URLs. |
| `STORAGE_ENDPOINT` | No | `http://localhost:9000` | Used to construct upload URLs. |

Do not use the JWT defaults outside local development.

## Local Setup

Install dependencies:

```bash
npm install
```

Run PostgreSQL locally and create the database expected by `DATABASE_URL`.

Start the API:

```bash
npm run start:dev
```

Open Swagger:

```text
http://localhost:4000/docs
```

## Scripts

```bash
npm run start:dev   # start Nest in watch mode
npm run build       # compile to dist/
npm run start       # run compiled dist/main.js
npm run lint        # lint src/**/*.ts
npm run typecheck   # TypeScript check
npm test            # run Jest specs
```

## API Surface

Most routes return:

```json
{
  "message": "Human-readable status",
  "data": {}
}
```

### Public Routes

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/auth/register` | Create account and return tokens. |
| `POST` | `/auth/login` | Authenticate and return tokens. |
| `GET` | `/themes` | List design themes. |
| `GET` | `/themes/:key` | Get one theme. |

### Authenticated Routes

Use `Authorization: Bearer <accessToken>`.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/auth/refresh` | Re-issue tokens from current JWT user. |
| `POST` | `/auth/logout` | Returns success, but does not revoke tokens. |
| `GET` | `/auth/me` | Return JWT user payload. |
| `POST` | `/spaces` | Create a space. |
| `GET` | `/spaces` | List current user's spaces. |
| `GET` | `/spaces/:id` | Get an owned space. |
| `POST` | `/spaces/:id/furniture-inputs` | Add furniture notes. |
| `GET` | `/spaces/:id/furniture-inputs` | List furniture notes. |
| `POST` | `/spaces/:id/assets/upload-url` | Create object-storage-style upload URL. |
| `POST` | `/spaces/:id/assets/complete` | Store asset metadata. |
| `GET` | `/spaces/:id/assets` | List assets. |
| `POST` | `/spaces/:id/process` | Run mock AI scene generation. |
| `GET` | `/spaces/:id/process/:jobId` | Return mock job status. |
| `GET` | `/spaces/:id/scene` | Get latest scene version. |
| `POST` | `/spaces/:id/scene/versions` | Create a scene version. |
| `PATCH` | `/spaces/:id/scene/objects/:objectId` | Create a new version with an object patch. |
| `POST` | `/spaces/:id/apply-theme` | Apply a theme and create a new scene version. |
| `GET` | `/spaces/:id/recommendations` | List or generate recommendations. |
| `POST` | `/recommendations/:id/accept` | Accept recommendation and create scene version. |
| `POST` | `/recommendations/:id/reject` | Reject recommendation. |

## Current Limitations

- Auth responses currently include the raw `UserEntity`. Since `UserEntity` has `passwordHash`, this must be replaced with a safe response DTO before any real deployment.
- Refresh tokens are issued but not actually used as refresh credentials by the frontend, and `/auth/refresh` is guarded by the normal JWT guard.
- Logout does not revoke tokens.
- AI processing is synchronous and mock-only.
- `getJobStatus()` always returns `completed`.
- Upload URLs are string-built object-storage paths, not real signed URLs.
- There are no TypeORM migrations yet.
- There is no health endpoint.
- There is no structured logging, metrics, tracing, alerting, or runbook.
- Test coverage is very thin.

## Tests

Existing tests:

- `src/modules/billing/billing.service.spec.ts`
- `src/modules/themes/theme-engine.service.spec.ts`

Run:

```bash
npm test
```

Recommended next tests:

- Auth register/login should not return `passwordHash`.
- Free-tier user cannot create more than three spaces.
- User cannot access another user's space.
- Scene generation creates a new `SceneVersionEntity`.
- Applying a theme creates a new scene version and updates `activeThemeKey`.
- Accepting a recommendation creates a new scene version.

## Production Hardening Checklist

- Replace raw entity responses with response DTOs.
- Require JWT secrets when `NODE_ENV=production`.
- Implement real refresh-token storage, rotation, and revocation.
- Add rate limits for auth and AI endpoints.
- Add migrations and production migration commands.
- Add real object storage integration.
- Replace `MockVisionModelService` with a real model adapter behind `VISION_MODEL_PORT`.
- Persist AI jobs with status, errors, retries, and ownership checks.
- Add `/health` and deployment smoke tests.
- Add structured logs around auth, scene generation, uploads, and recommendations.

## CEO Read

The backend has the right bones. The module boundaries and scene versioning model are good. The weak points are not architecture taste, they are production discipline: auth leakage, fake jobs, fake uploads, missing migrations, and low test coverage.

Fix those before adding more product surface.
