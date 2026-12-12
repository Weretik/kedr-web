# Frontend plan

Use the Next.js variant. Follow [Site modules](../../../../../architecture/site/structure/modules.md), [organization](../../../../../standards/shared/code-organization.md), [delivery](../../../../../standards/shared/delivery-rules.md), [testing](../../../../../standards/shared/testing-rules.md) and [idempotency](../../../../../standards/shared/idempotency-rules.md). [Runtime](nextjs.md) and [screens](visual.md) specify the handoffs.

## Baseline at de28fce3

Inspected project.json, Nx graph, tsconfig.base.json, public indexes, eslint.config.cjs and tools/architecture/project-boundary-rules.mjs. Existing Site libraries share scope:site. Each row below has lint, typecheck and vite:test. The site app has lint and typecheck but no vite:test. Next 16.4.6 is locked. No new dependencies, projects, transport or state framework.

| Nx project                                            | Domain / type                     | Existing edges and public entry                                                                                                            |
| ----------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| site-cart-feature                                     | cart / feature                    | @site/cart/feature exposes CartRuntime and CheckoutPage. Uses cart model, UI and data-access, core i18n/config, company and product model. |
| site-cart-model                                       | cart / model                      | @site/cart/model owns getCartTotals, isCartQuantity and buildCheckoutCommand with no domain imports.                                       |
| site-cart-ui                                          | cart / ui                         | @site/cart/ui uses cart model, shared UI and core i18n/config. Keep CheckoutContacts internal.                                             |
| site-cart-data-access                                 | cart / data-access                | @site/cart/data-access exports createQuickOrder over shared contracts and server API.                                                      |
| site-cart-seo                                         | cart / util                       | @site/cart/seo delegates robots policy to site-core-seo.                                                                                   |
| site-catalog-data-access and site-product-data-access | catalog and product / data-access | @site/catalog/data-access and @site/product/data-access use their own models, core i18n, shared contract and site-shared-api-client.       |
| site-catalog-model                                    | catalog / model                   | @site/catalog/model exports DEFAULT_LISTING_QUERY.                                                                                         |

**AF-01 · verified in EN-01.** The allowed cart to product model edge alone cannot resolve articles. Direct use of the existing loaders would violate the documented flow list. [EN-01](../tasks/EN-01.md) documents and tests three precise cart feature edges. Keep feature-to-feature imports, transport in UI, cross-domain model imports and shell dependencies on cart prohibited. No current violation identified in the inspected paths.

## Planned ownership

See the [actual tree](../../../../../features/site/order-calculator.md) and [audit](../code-audit/audit.md) for delivery changes.

Paths are relative to the repository. For brevity M, F, U and S expand to `libs/site/cart/model/src/lib`, `libs/site/cart/feature/src/lib`, `libs/site/cart/ui/src/lib` and `libs/site/cart/seo/src/lib`. New unless marked existing. Task files expand all paths.

| Path                                                          | Responsibility                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------ |
| apps/site/src/app/[locale]/order-calculator/page.tsx          | Validate locale, call metadata and page exports.                   |
| S/calculator-metadata.ts                                      | Localized private metadata.                                        |
| libs/site/core/seo/src/lib/crawling/robots-file.ts (existing) | Extend PRIVATE_PATHS only.                                         |
| U/cart/drawer/cart-drawer.tsx (existing)                      | Localized entry in existing description area, close on navigation. |
| M/calculator/parse-list.ts                                    | Source grammar and row errors.                                     |
| M/calculator/worksheet.ts                                     | Unique lines, quantity transitions, eligibility and totals.        |
| M/calculator/draft-codec.ts                                   | Bounded identity and quantity serialization.                       |
| F/calculator/lookup/read-products.ts                          | Server-only search, exact resolution and projection.               |
| F/calculator/lookup/lookup-action.ts                          | Validate public input and bound concurrency.                       |
| F/calculator/runtime/calculator-page.tsx                      | Nonpersonal server frame with client leaf.                         |
| F/calculator/runtime/use-worksheet.ts                         | Search generations, paste preview, edits.                          |
| F/calculator/runtime/draft-storage.ts                         | Browser storage, fragment and clipboard adapter.                   |
| F/calculator/runtime/calculator-controller.tsx                | Compose editor and checkout states.                                |
| F/calculator/runtime/use-submission.ts                        | Attempt lifecycle and receipt.                                     |
| U/calculator/editor/search.tsx                                | Query, paged choices and quantity.                                 |
| U/calculator/editor/import-review.tsx                         | Paste and row correction.                                          |
| U/calculator/editor/lines.tsx                                 | Responsive list and row controls.                                  |
| U/calculator/editor/summary.tsx                               | Sticky actions and totals.                                         |
| U/calculator/order/order-panel.tsx                            | Existing contacts, sending, errors and receipt.                    |
| U/calculator/styles/worksheet.module.css                      | Scoped layout, tokens and print.                                   |
| U/i18n/calculator-copy.ts                                     | Typed uk/ru strings and announcements.                             |

Extend only public indexes needed for those roles. Existing order transport, attempt helper, validation, catalog loaders and shell stay intact. Keep drawer change to one link. No additions to the already busy cart store or checkout view. Split before 150 component or 200 module lines, at most six production files per leaf folder, colocated specs first. Verify actual tree and edges in the new feature card after implementation.
