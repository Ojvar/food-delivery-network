# SchoolApp

A multi-tenant SaaS platform for school and education-center stores, student purchases, and hot-meal reservations.

## MVP technology baseline
- Backend: NestJS + TypeScript (`apps/api`), Prisma ORM
- Frontend: Quasar (Vite) + Vue 3 + TypeScript (`apps/web`)
- Shared types: `packages/shared`
- Database: PostgreSQL
- Local infrastructure: Docker Compose (`infra/docker`)
- Deployment target: Docker Swarm
- Architecture: modular monolith first, with explicit boundaries that allow selective service extraction later.

## Product scope
- Organizations and branches with strict tenant isolation.
- Stores, products, prices, inventory, and store operators.
- Guardian and student wallets, plus organization-funded credit.
- Main/restricted guardians and approval workflows.
- Hot-meal menus, reservations, fulfillment, and contractor operations.
- Delivered, missing, and substituted item reconciliation.
- Basic operational financial records, approved refunds, and dashboards.

Online payments, installments, advanced accounting, and AI features are future extensions, not MVP blockers.

## Repository layout
```text
apps/api          NestJS API (health, Swagger, Prisma)
apps/web          Quasar SPA (app shell + API status view)
packages/shared   Shared TypeScript types
infra/docker      Local Docker Compose (PostgreSQL)
docs/             Architecture, plan, workflow, local development
.github/workflows CI
```
See `docs/DEVELOPMENT_PLAN.md` for the execution sequence and `docs/ARCHITECTURE.md` for boundaries.

## Prerequisites
- Node.js 24 LTS (see `.nvmrc`; `nvm install && nvm use`)
- pnpm 12.28.0 (pinned in `package.json`; `corepack enable` or `npm i -g pnpm@12.28.0`)
- Docker with the Compose plugin

## Installation
```bash
pnpm install --frozen-lockfile
```
This also generates the Prisma client, builds `packages/shared` and prepares Quasar types.

## Environment setup
```bash
cp infra/docker/.env.example infra/docker/.env   # database container credentials
cp apps/api/.env.example apps/api/.env           # API: PORT, DATABASE_URL, CORS_ORIGINS
cp apps/web/.env.example apps/web/.env           # Web: QCLI_API_BASE_URL
```
Keep `DATABASE_URL` in `apps/api/.env` consistent with `infra/docker/.env`.

## Local database
```bash
pnpm db:up     # start PostgreSQL and wait until healthy
pnpm db:down   # stop it (data stays in the schoolapp_postgres-data volume)
```

## Development
```bash
pnpm dev        # API (http://localhost:3000) + web (http://localhost:9000)
pnpm dev:api    # API only; Swagger UI at http://localhost:3000/docs
pnpm dev:web    # web only
```

## Tests, checks and build
```bash
pnpm test           # API unit + e2e tests (database mocked)
pnpm lint           # oxlint
pnpm typecheck      # tsc / vue-tsc
pnpm format:check   # Prettier (pnpm format to fix)
pnpm build          # production builds
pnpm check          # all of the above, as in CI
```

More detail: `docs/LOCAL_DEVELOPMENT.md`.
