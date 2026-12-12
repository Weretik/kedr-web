# TS-007 — Lines table and phone rows

- **Task ID:** TS-007
- **Covers:** SC-005, SC-006, SC-010, SC-011, SC-012, SC-021
- **Depends on:** TS-005
- **Exact paths:** `libs/site/cart/ui/src/lib/calculator/sheet/*` + specs
- **Test level:** component
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Table from 1024 px, stacked rows below; quantity field with − / + and error, remove with undo notice, status chip with reason, «Ціна змінилась», empty state, merge notice. Accessible names include the product name.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Component specs for statuses, invalid quantity, undo, 100 rows render.
