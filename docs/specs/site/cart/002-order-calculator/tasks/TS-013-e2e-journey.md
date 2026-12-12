# TS-013 — End-to-end journey

- **Task ID:** TS-013
- **Covers:** SC-007, SC-017
- **Depends on:** TS-011
- **Exact paths:** `apps/stack-e2e/src/site/order-calculator.spec.ts`
- **Test level:** E2E (CI)
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Open the page, paste two seeded codes, recognise, add, fill contacts, send, see the confirmation. Runs in the existing full-stack E2E workflow; not run locally without the owner's permission.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

CI `e2e.yml` green on pull request 2.
