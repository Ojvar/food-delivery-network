# Local Development

## Toolchain
| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 24 LTS (`.nvmrc`) | Prisma 7 officially supports Node 20.19+/22.12+/24; Node 26 is not yet listed |
| pnpm | 12.28.0 | pinned via `packageManager` in the root `package.json` |
| Docker + Compose plugin | any recent | only PostgreSQL runs in Docker |

```bash
nvm install && nvm use          # reads .nvmrc
npm i -g pnpm@12.28.0           # or: corepack enable
pnpm install --frozen-lockfile
```

## Environment files
| File | Purpose |
| --- | --- |
| `infra/docker/.env` | `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` (required), `POSTGRES_PORT` |
| `apps/api/.env` | `NODE_ENV`, `PORT`, `DATABASE_URL`, `CORS_ORIGINS` (comma-separated) |
| `apps/web/.env` | `QCLI_API_BASE_URL` (only `QCLI_`-prefixed vars reach browser code) |

Copy each from its `.env.example`. `.env` files are git-ignored. The API validates its configuration at startup (`apps/api/src/config/app-config.ts`) and exits with a list of problems if anything is invalid.

## Database
```bash
pnpm db:up                         # docker compose -f infra/docker/docker-compose.yml up -d --wait
pnpm db:logs                       # follow PostgreSQL logs
pnpm db:down                       # stop; keeps the schoolapp_postgres-data volume
docker compose -f infra/docker/docker-compose.yml down -v   # stop AND delete all data
```
Check connectivity from Prisma:
```bash
pnpm --filter api exec prisma migrate status
echo 'SELECT 1;' | pnpm --filter api exec prisma db execute --stdin
```
The Prisma schema (`apps/api/prisma/schema.prisma`) has no models yet; the generated client lives in `apps/api/src/generated/` (git-ignored, regenerated on install or with `pnpm --filter api prisma:generate`).

## Running the apps
```bash
pnpm dev            # both apps in parallel
```
- API: http://localhost:3000
  - `GET /health`: liveness, always 200 while the process runs
  - `GET /health/ready`: readiness, 200 when PostgreSQL answers `SELECT 1`, otherwise 503
  - Swagger UI: http://localhost:3000/docs (OpenAPI JSON at `/docs-json`)
- Web: http://localhost:9000, showing the API and database status. The API origin is added to the page's Content-Security-Policy `connect-src` from `QCLI_API_BASE_URL`.

Production-style API run: `pnpm build && pnpm --filter api start`.

## Quality checks
```bash
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build   # = pnpm check
```
CI (`.github/workflows/ci.yml`) runs the same steps on pushes to `main`/`develop` and on pull requests. Tests mock the database, so CI does not start PostgreSQL.
