# Product Scope — Comprehensive MVP

## Actors
- Platform administrator
- Organization owner/administrator
- Branch manager
- Store operator
- Meal contractor/operator
- Guardian (main or restricted)
- Student

## Organization and branches
- Support multiple organizations and branches.
- An organization may be owned/operated by a school or an external contractor.
- Keep organization data isolated from other organizations.
- Allow shared or branch-specific menus/catalogs through explicit configuration.

## Store
- Manage products, categories, prices, stock, and operators.
- Record sales and fulfillment.
- Track stock movements and reasons.
- Support discrepancies between ordered and delivered items.

## Guardians and students
- A guardian may be associated with one or more students, subject to authorization.
- Support main and restricted guardians.
- Main guardian can define permissions and approval requirements for restricted guardians.
- Guardian mobile verification is required in the initial product.
- Student phone number is optional.
- Installments are out of MVP scope.

## Wallet and credit
- Support guardian wallet and student wallet.
- Support organization-funded credit separately from privately funded balance.
- Preserve source and ownership of each credit.
- Wallet changes must be auditable and transaction-safe.
- Do not implement credit/overdraft unless explicitly specified by product policy.

## Hot meals
- A contractor/operator is always identified; the school itself may act as contractor.
- Support menus shared across branches or limited to selected branches.
- Configurable reservation visibility/window.
- Default pickup location can be classroom or cafeteria.
- MVP records cash/card as operational payment methods; online payment is deferred.
- Refunds require approval.
- Contractor settlement rules must be defined before implementation of settlement workflows.

## Fulfillment and discrepancies
For each order/reservation line, preserve:
- Ordered quantity
- Delivered quantity
- Missing quantity
- Substituted item and quantity, when applicable
- Actor, timestamp, and reason for changes

Sensitive discrepancies require approval. Approved differences must flow into reporting and financial calculations.

## MVP exclusions
- Installments
- Online payment gateway
- Advanced accounting/general ledger
- AI-powered features
- Premature microservice deployment

## Acceptance principle
A workflow is not complete merely because a record can be created. It must include authorization, validation, state transitions, auditability, failure handling, and tests for important invariants.
