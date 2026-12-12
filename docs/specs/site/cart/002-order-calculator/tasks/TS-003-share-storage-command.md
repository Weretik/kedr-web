# TS-003 — Share link, storage codec and order command

- **Task ID:** TS-003
- **Covers:** SC-012, SC-013, SC-014, SC-015, SC-017, SC-024
- **Depends on:** TS-001
- **Exact paths:** `libs/site/cart/model/src/lib/calculator/share/{share-link,calculator-storage-codec,calculator-command}.ts` + specs
- **Test level:** unit
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Specs first: `#items=` v1 round trip, invalid parts reported, ≤ 100 entries; storage v1 with prices only for the change notice, broken value ignored; command from orderable lines only through the existing `buildCheckoutCommand`; no contacts in link or storage.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

Codec and command specs pass.
