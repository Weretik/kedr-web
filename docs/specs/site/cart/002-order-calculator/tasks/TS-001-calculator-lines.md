# TS-001 — Calculator lines: types, reducer, totals, line status

- **Task ID:** TS-001
- **Covers:** SC-002, SC-005, SC-006, SC-009, SC-010, SC-020
- **Depends on:** none
- **Exact paths:** `libs/site/cart/model/src/lib/calculator/lines/{calculator-types,calculator-reducer,calculator-totals,line-status}.ts` + specs
- **Test level:** unit
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Write the specs first from R-002, R-003, R-006, R-007: merge by code, 1…1000 with no clipping, 100-line limit with the count left over, undo of the last removal or replacement, totals from orderable lines only, status from product facts and the purchase mode passed in.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Reducer, totals and status specs pass (`npx nx run site-cart-model:vite:test -- --run`).
