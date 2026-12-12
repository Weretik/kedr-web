# TS-014 — Documentation, maps and the feature audit

- **Task ID:** TS-014
- **Covers:** all
- **Depends on:** TS-001…TS-013
- **Exact paths:** `docs/features/site/order-calculator.md`, `docs/features/README.md`, `docs/architecture/site/structure/modules.md`, `docs/architecture/site/platform/{seo-architecture,rendering-and-caching}.md`, `docs/specs/README.md`, this SDD (`verification/`, `code-audit/audit.md`)
- **Test level:** documentation
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Feature card with Mermaid diagram, code tree and tests; catalog row; policy table row; route table row; flow note `site-cart-feature->site-product-model`; spec index status; full `$frontend-code-audit` and fixes; `npm run docs:check`, `architecture:structure`, `architecture:boundaries`.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

All checks pass; audit findings fixed in pull request 2.
