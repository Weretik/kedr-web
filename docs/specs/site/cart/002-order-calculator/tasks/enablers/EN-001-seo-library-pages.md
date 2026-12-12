# EN-001 — Move checkout metadata into `metadata/checkout/` so the cart SEO library can serve two pages

- **Task ID:** EN-001
- **Enables:** TS-009
- **Depends on:** none
- **Exact paths:** `libs/site/cart/seo/src/lib/checkout-metadata.ts` → `libs/site/cart/seo/src/lib/metadata/checkout/checkout-metadata.ts` (and its spec); `libs/site/cart/seo/src/index.ts`
- **Test level:** unit (existing spec moved)
- **Architecture baseline:** [frontend design](../../design/frontend.md); no open finding

## Work

Move the file and its spec unchanged; keep the public export. No behavior change.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

`npx nx run site-cart-seo:vite:test -- --run` passes with the same number of tests; `npm run architecture:structure` clean.
