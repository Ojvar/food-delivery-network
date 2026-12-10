# SchoolApp

A multi-tenant SaaS platform for school and education-center stores, student purchases, and hot-meal reservations.

## MVP technology baseline
- Backend: NestJS + TypeScript
- Frontend: Quasar + Vue
- Database: PostgreSQL
- Deployment: Docker Swarm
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
See `docs/DEVELOPMENT_PLAN.md` for the execution sequence and `docs/ARCHITECTURE.md` for boundaries.
