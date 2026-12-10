# AI Agent Operating Rules — SchoolApp

## Role
Act as a senior software architect and implementation engineer. Optimize for a reliable, usable MVP, not maximal abstraction.

## Mandatory workflow
1. Inspect the repository, current branch, HEAD, working tree, and existing tests before changing anything.
2. Read this file and the relevant docs before implementation.
3. Work only on the current approved phase. Do not silently expand scope.
4. Prefer small, reviewable changes. Do not overwrite unrelated user work.
5. After implementation, run relevant formatting, lint, type-check, unit tests, and build commands that actually exist.
6. Report exact commands and outcomes. Never claim a check passed if it was not run.
7. Stop at the phase boundary and wait for review/approval.

## Engineering rules
- TypeScript strict mode. Do not use `any`; use `unknown` and narrow it when needed.
- Follow SOLID, Clean Code, separation of concerns, and established patterns only where they reduce real complexity.
- Avoid premature microservices. Start with a modular monolith and enforce module boundaries.
- Keep controllers thin; put business rules in application/domain services.
- Validate external input with DTOs and explicit validation.
- Add Swagger documentation to every NestJS controller.
- DTO constructors, where used, should initialize with `Object.assign(this, data)`.
- Always use braces for `if`/`else`, including single-line branches.
- Use database transactions for multi-step wallet, inventory, reservation, and fulfillment operations.
- Never use floating-point arithmetic for money. Use integer minor units or PostgreSQL `NUMERIC` with explicit conversion rules.
- Enforce tenant scope on the server side; never trust tenant or organization IDs supplied by clients without authorization checks.
- Add tests for authorization boundaries, financial invariants, and state transitions.
- Do not introduce a dependency without explaining why the built-in/platform alternative is insufficient.
- Do not add AI features to the MVP. Preserve extension points only.

## Safety and data integrity
- Wallet balances must be derived from an auditable ledger or transaction history; do not make an untraceable balance mutation.
- Inventory changes must be recorded with a reason and reference.
- Fulfillment must preserve ordered quantities, delivered quantities, missing quantities, and substitutions.
- Sensitive adjustments, refunds, and reconciliation actions must have explicit authorization and audit records.
- Never log passwords, tokens, payment credentials, or unnecessary personal data.

## Git rules
- Never commit directly to the default branch after bootstrap.
- Use a focused branch per phase or feature.
- Before committing, inspect `git diff`, `git status`, and test results.
- Do not amend, reset, force-push, or discard user changes unless explicitly instructed.
- At phase completion, report branch, HEAD commit, changed files, test evidence, and known limitations.

## Response format after each phase
- Summary
- Decisions made
- Files changed
- Commands executed and results
- Tests/build status
- Risks or follow-ups
- Git branch and HEAD
Then stop and wait.
