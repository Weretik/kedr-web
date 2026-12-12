# TS-011 — Controllers, platform adapters, page, route and sitemap

- **Task ID:** TS-011
- **Covers:** SC-001…SC-022 (composition)
- **Depends on:** TS-002, TS-004, TS-006, TS-007, TS-008, TS-009, TS-010
- **Exact paths:** `libs/site/cart/feature/src/lib/calculator/{controllers,platform,page}/*`, `apps/site/src/app/[locale]/order-calculator/page.tsx`, `apps/site/src/app/sitemap.ts`, `libs/site/cart/feature/src/index.ts` + specs
- **Test level:** integration (JSDOM)
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Controller hooks for sheet, paste and send (attempt key reused on retry, renewed after change/success/409; pending lock), share and print adapters, server page with H1/how-to/JSON-LD and the island, thin route, sitemap entries.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

Feature specs: paste → add, send outcomes and key reuse, share fallback; `site:typecheck` passes.
