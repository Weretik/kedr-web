# TS-012 — Entry links in the shell and the wholesale page

- **Task ID:** TS-012
- **Covers:** SC-022
- **Depends on:** TS-011
- **Exact paths:** `libs/site/core/shell/src/lib/navigation/site-navigation.ts`, `libs/site/core/shell/src/lib/i18n/shell-dictionary.ts`, `libs/site/core/shell/src/lib/header/bars/category-bar.tsx`, `libs/site/core/shell/src/lib/header/menus/mobile-menu.tsx`, `libs/site/core/shell/src/lib/footer/site-footer.tsx`, wholesale UI block in `libs/site/content/ui` + specs
- **Test level:** unit/component
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

One link each in the existing style; wholesale call to action for list orders. No other visual change.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

`site-core-shell` and `site-content-ui` specs pass.
