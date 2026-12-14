# Architecture decisions

One file per significant architectural decision, named `NNNN-kebab-title.md` (next free number).
Written when a choice between real alternatives has lasting consequences. The CLAUDE.md of the app
says when to write one and how.

## Format

```md
# NNNN – Title

- **Status:** Proposed | Accepted | Superseded by NNNN
- **Date:** YYYY-MM-DD

## Context

What forced the decision. Constraints, not a story.

## Decision

What we do, concretely.

## Alternatives considered

- Option – why not.

## Consequences

What gets easier, what gets harder, what to watch.
```

A decision is not edited after it is accepted, except to fix facts. To change course, add a new record
and mark the old one `Superseded by NNNN`.

## Index

| #                                                    | Decision                                                          | Status   |
| ---------------------------------------------------- | ----------------------------------------------------------------- | -------- |
| [0001](./0001-modular-monolith.md)                   | Modular monolith with domain modules                              | Accepted |
| [0002](./0002-multi-file-prisma-schema.md)           | Prisma schema split by domain, one client                         | Accepted |
| [0003](./0003-transfer-as-paired-rows.md)            | Transfer stored as two paired rows                                | Accepted |
| [0004](./0004-ownership-through-account.md)          | Transaction ownership through its account                         | Accepted |
| [0005](./0005-money-and-currency.md)                 | Money as Decimal, currency per account                            | Accepted |
| [0006](./0006-stateless-jwt-session.md)              | Stateless own JWT session after OIDC login                        | Accepted |
| [0007](./0007-commonjs-and-esm-only-deps.md)         | Stay CommonJS, pin or avoid ESM-only packages                     | Accepted |
| [0008](./0008-oidc-client-library.md)                | `openid-client` v6 as OIDC client, `module: node20`               | Accepted |
| [0009](./0009-login-checks-in-signed-cookie.md)      | OIDC login checks in a short-lived signed cookie                  | Accepted |
| [0010](./0010-token-delivery-and-logout.md)          | Token delivery, fixed refresh expiry, IdP logout                  | Accepted |
| [0011](./0011-global-jwt-guard.md)                   | Global default-deny JWT guard, `@Public()` opt-out                | Accepted |
| [0012](./0012-ownership-layer.md)                    | Ownership layer: owner scope in the query, foreign equals missing | Accepted |
| [0013](./0013-opening-balance-and-fixed-currency.md) | Opening balance as an account field, currency fixed at creation   | Accepted |
| [0014](./0014-category-names-and-delete.md)          | Category names unique and case-sensitive, used category kept      | Accepted |
| [0015](./0015-income-and-expense-transactions.md)    | Transactions: scoped reference reads, read-only transfer sides    | Accepted |
| [0016](./0016-transactions-list.md)                  | Transactions list: keyset cursor, filters as predicates, indexes  | Accepted |
| [0017](./0017-transfers.md)                          | Transfers: one resource over the pair, atomic writes, no category | Accepted |
| [0018](./0018-account-balances.md)                   | Account balance computed on read, counted up to a day             | Accepted |
| [0019](./0019-isolation-tests-against-postgres.md)   | Isolation and database behaviour tested against a real Postgres   | Accepted |
| [0020](./0020-transaction-totals.md)                 | Transaction totals: one service, rows folded per currency         | Accepted |
| [0021](./0021-dashboard.md)                          | Dashboard: feature of transactions, windows per currency          | Accepted |
| [0022](./0022-dashboard-trend.md)                    | Dashboard trend: totals by day, folded into months                | Accepted |
| [0023](./0023-container-image.md)                    | Container image: shared Dockerfile, migrations as a command       | Accepted |
| [0024](./0024-seed-and-scripts.md)                   | Developer scripts with tsx, demo seed replaces one user's data    | Accepted |
| [0025](./0025-http-hardening.md)                     | HTTP hardening: strict CSP, CORS allow-list, rate limit buckets   | Accepted |
| [0026](./0026-rate-limit-in-redis.md)                | Rate limit counters in Redis, 503 while Redis is away             | Accepted |
| [0027](./0027-swagger-off-in-production.md)          | Swagger UI off in production by default                           | Accepted |
| [0028](./0028-openapi-export-and-api-contract.md)    | OpenAPI export compiled with tsc, contract in the API package     | Accepted |
| [0029](./0029-user-deletion.md)                      | Users delete their own account, domains erase data through a port | Accepted |
| [0030](./0030-continuous-integration.md)             | CI: three jobs, the project's own packages                        | Accepted |
| [0031](./0031-deployment-to-kubernetes.md)           | Kubernetes: a closed Helm chart, migrations in an init container  | Accepted |
| [0032](./0032-web-as-backend-for-frontend.md)        | The web as a backend for frontend: its server holds the tokens    | Accepted |
