# TS-009 — Calculator metadata and breadcrumbs

- **Task ID:** TS-009
- **Covers:** SC-023
- **Depends on:** EN-001
- **Exact paths:** `libs/site/cart/seo/src/lib/metadata/calculator/calculator-metadata.ts`, `libs/site/cart/seo/src/lib/json-ld/calculator-breadcrumbs.ts` + specs
- **Test level:** unit
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Titles and descriptions of the SEO design in both locales through `buildPageMetadata`; self canonical; alternates; BreadcrumbList.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Done 2026-12-12 on `feat/order-calculator-opus`; specs written before the code where the task has behavior. Fresh results: [implementation evidence](../verification/implementation.md), findings: [audit](../code-audit/audit.md).

## Checkpoint

`site-cart-seo` specs pass.
