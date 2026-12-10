# Development Plan

## Delivery strategy
Build the smallest coherent vertical slice first, then expand by business capability. Do not attempt to implement every module in parallel.

## Phase 0 — Repository and engineering baseline
- Establish monorepo structure and package manager.
- Add root scripts, formatting/linting/type-checking conventions.
- Add environment example files without secrets.
- Add Docker Compose for local PostgreSQL and required local dependencies.
- Add CI checks.
- Document exact local setup.
**Exit criteria:** clean install, successful checks, database starts, backend and frontend skeletons boot.

## Phase 1 — Identity, tenancy, and authorization
- Organization and branch model.
- User identity and guardian/student relationships.
- Role/permission model and tenant-scoped access.
- Guardian mobile verification integration boundary.
**Exit criteria:** tests prove cross-tenant access is denied and role/branch scopes work.

## Phase 2 — Catalog, store, and inventory
- Product/category and pricing.
- Store/operator assignment.
- Stock movement ledger.
- Basic purchase/order flow.
**Exit criteria:** stock cannot silently go negative unless a documented policy allows it; every movement is auditable.

## Phase 3 — Wallet and operational finance
- Wallet accounts and immutable ledger entries.
- Guardian/student wallet ownership and organization credit.
- Atomic debit/credit and idempotency.
- Main/restricted guardian approvals.
**Exit criteria:** concurrency and rollback tests protect financial invariants.

## Phase 4 — Meals and reservations
- Contractors and branch/menu scope.
- Menus, reservation windows, and pickup locations.
- Reservation lifecycle and operational cash/card recording.
- Cancellation and approved refunds.
**Exit criteria:** reservation rules and state transitions are tested.

## Phase 5 — Fulfillment and reconciliation
- Ordered/delivered/missing/substituted quantities.
- Approval workflow for sensitive discrepancies.
- Inventory and financial adjustment integration.
- Reports and operational dashboards.
**Exit criteria:** a full discrepancy scenario is auditable and produces consistent stock/financial results.

## Phase 6 — MVP hardening and deployment
- Authorization/security review.
- Observability, backups, restore test, health checks.
- Docker Swarm deployment configuration.
- Smoke tests and operator-focused usability review.
**Exit criteria:** documented repeatable deployment and a verified end-to-end demo.

## Execution rules
- Estimate phases after repository inspection; do not promise a fixed 14-day completion without measuring scope and available execution capacity.
- Every phase is implemented on a dedicated branch.
- Keep pull requests small and reviewable.
- Stop after each phase and provide evidence before continuing.
