# TS-010 — Browser store and persistence

- **Task ID:** TS-010
- **Covers:** SC-012, SC-013, SC-015, SC-024
- **Depends on:** TS-001, TS-003
- **Exact paths:** `libs/site/cart/feature/src/lib/calculator/state/{calculator-store,calculator-persistence}.ts` + specs
- **Test level:** integration (JSDOM)
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

One store per page with a neutral server snapshot; read storage and the fragment after hydration; link wins and keeps the previous entries for one undo; fragment removed with `replaceState`; write after each change; storage blocked → memory mode flag; `cart_v1` untouched.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Feature specs: restore, link over local, broken storage, blocked storage, no contacts persisted.
