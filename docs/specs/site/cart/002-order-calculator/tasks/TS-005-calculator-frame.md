# TS-005 — Page frame, copy, scoped theme and print styles

- **Task ID:** TS-005
- **Covers:** SC-001, SC-016, SC-021, SC-022
- **Depends on:** TS-001
- **Exact paths:** `libs/site/cart/ui/src/lib/calculator/frame/*`, `libs/site/cart/ui/src/lib/i18n/calculator-copy.ts` + specs
- **Test level:** component
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Heading with «До каталогу», how-to, toolbar (share, print, clear) disabled when empty; CSS module with light/dark tokens on `[data-calculator]` and `@media print` (print header with company and date, print-only footer note). UK/RU copy typed against one key set.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

Component specs: labels in both locales, toolbar disabled state, print-only blocks present.
