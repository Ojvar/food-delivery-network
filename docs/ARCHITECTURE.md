# Initial Architecture

## 1. Architectural approach
Start as a modular monolith. Deploy one backend application initially, but maintain strict domain/module ownership. Extract a module into a service only when scaling, team ownership, deployment independence, or operational isolation justifies the cost.

## 2. Logical modules
- Identity & Access: users, authentication integration, roles, permissions, guardian relationships.
- Tenancy: organizations, branches, tenant context and isolation.
- Catalog: products, categories, price lists.
- Store Operations: inventory, stock movements, sales and order fulfillment.
- Wallet & Ledger: guardian/student wallets, organization credits, immutable financial entries.
- Meal Planning: contractors, menus, meal items, reservation windows and policies.
- Meal Reservations: reservations, payments recorded as operational methods, cancellations and refunds.
- Fulfillment & Reconciliation: delivered/missing/substituted items, discrepancy approval and financial effects.
- Notifications: notification preferences and delivery abstraction.
- Audit: actor, action, target, timestamp, reason and correlation metadata.

These are initial boundaries, not a mandate to create a NestJS module for every noun. Keep modules cohesive and avoid circular dependencies.

## 3. Multi-tenancy
- Organization is the tenant boundary.
- A tenant may have multiple branches.
- Every tenant-owned record must have an organization scope, directly or through a well-defined parent.
- Authorization and tenant scoping must be enforced server-side in every query/use case.
- Cross-tenant access must be denied by default.
- Decide deliberately which catalog/menu data can be shared across branches and model explicit ownership/scope.

## 4. Financial integrity
- Represent money in integer minor units or PostgreSQL NUMERIC with explicit serialization and rounding rules.
- Record wallet operations as append-only ledger entries; corrections use compensating entries, not destructive edits.
- Use database transactions and idempotency protection for operations that can be retried.
- Define invariants before implementing wallet debit/credit, refunds, and contractor settlement.
- MVP accounting is operational, not a full general ledger.

## 5. Inventory and fulfillment
- Record stock movements rather than silently overwriting stock.
- Preserve ordered, delivered, missing, and substituted quantities separately.
- A substitution must identify the original item, replacement item, quantity, actor, time, and reason.
- Define which discrepancies require approval; apply approved discrepancies to inventory and financial records consistently.

## 6. Integration boundaries
- Authentication provider integration behind an adapter/interface.
- Notifications behind channel-independent interfaces.
- Payment provider integration is deferred; MVP supports cash/card operational recording without assuming an online gateway.
- AI integrations are future extensions and must not be dependencies of core workflows.

## 7. Infrastructure
- Docker-based local development.
- Docker Swarm deployment target.
- Keep application configuration environment-driven and secrets outside the repository.
- Add health/readiness endpoints, structured logs, request correlation, and graceful shutdown.
- CI should run formatting, lint, type-check, tests, and build.

## 8. Decisions requiring validation during discovery
- Authentication provider and exact identity model.
- Whether tenant isolation requires PostgreSQL Row-Level Security in addition to application-level enforcement.
- Money currency and minor-unit convention.
- Reservation cut-off, cancellation, refund, and approval policies.
- Shared vs branch-specific catalog/menu ownership.
- Deployment topology, backup/restore, and observability stack.
