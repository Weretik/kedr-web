# TS-006 — Search and paste blocks

- **Task ID:** TS-006
- **Covers:** SC-002, SC-003, SC-004, SC-007, SC-008, SC-009
- **Depends on:** TS-005
- **Exact paths:** `libs/site/cart/ui/src/lib/calculator/add/*` + specs
- **Test level:** component
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Combobox search (keyboard, exact match marked, quantity field, empty and error rows), paste panel (textarea, counter, «Розпізнати», progress), result groups with counts, choices for ambiguous lines, inline edit and skip for problem lines, «Додати N позицій».

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Component specs for each outcome group and keyboard flow.
