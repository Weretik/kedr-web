# TS-008 — Summary, contacts form and send results

- **Task ID:** TS-008
- **Covers:** SC-010, SC-017, SC-018, SC-019, SC-020
- **Depends on:** TS-005
- **Exact paths:** `libs/site/cart/ui/src/lib/calculator/summary/*` + specs
- **Test level:** component
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Sticky summary (desktop) and bottom bar with a sheet (phone): positions, units, total, blocked count with «Прибрати їх»; contacts with the cart rules; pending lock; success receipt with short number and «Новий розрахунок»; validation, conflict and uncertain messages with the manager's phone.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Component specs for every send state.
