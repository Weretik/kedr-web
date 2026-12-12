# TS-004 — Cached product lookups and their Server Functions

- **Task ID:** TS-004
- **Covers:** SC-002, SC-003, SC-004, SC-007, SC-008, SC-012, SC-015
- **Depends on:** TS-001
- **Exact paths:** `libs/site/cart/data-access/src/lib/contracts/product-contracts.ts`, `libs/site/cart/data-access/src/lib/loaders/{calculator-products,resolve-codes}.ts`, `libs/site/cart/feature/src/lib/calculator/actions/{search-calculator-products,resolve-calculator-codes}.ts` + specs
- **Test level:** unit
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Specs first with typed `ProductListRowDto` fixtures: exact `id` choice with `sort=IdAsc`, no wrong product when the page is full, distinct codes, concurrency 4, failed read not cached, input validation of the Server Functions (codes ≤ 100, term 2…100, locale).

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

`site-cart-data-access` and `site-cart-feature` action specs pass.
