# Feature audit: Admin «Показувати на сайті»

- **Scope:** `libs/admin/products/{model,data-access,ui,feature}`, `libs/admin/site-models/{model,data-access,ui}` (row mark and fixtures), the contract snapshot and generated types.
- **Date:** 2026-12-14, after implementation, by skill `frontend-code-audit`.
- **Sources:** [code organization](../../../../../standards/shared/code-organization.md), [list and detail pages](../../../../../standards/admin/list-detail-pages.md), [idempotency rules](../../../../../standards/shared/idempotency-rules.md), [contracts](../../../../../contracts/README.md), KedrStore `docs/sdd/architecture/overview/quality-targets.md`, feature review list of the architecture toolkit.
- **Method:** static review of every changed file, `npm run architecture:structure`, `npm run architecture:boundaries`, `npm run docs:check`, lint, typecheck and focused tests of the 8 changed projects. No browser or E2E run (not permitted without the owner's separate consent).

## Step 0: quality targets

The client depends on the API write P95 ≤ 2 s (measured 1 159 ms, 2026-11-19). The new request is a rare admin write; the panel adds one cached details read that the page already made. The project still has no target for Admin screen load time (known, retail prices audit AF-001).

## Checks

| Check              | Result                                                                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Boundaries         | feature → data-access → shared api-client and contracts; site-models gets `siteVisibility` from its own contract and model (no import from products); `architecture:boundaries` passed for 175 projects. |
| Layers and folders | Role folders only; `products/model/src/entities` 5 production files, `products/feature/src/components` 5; `architecture:structure` passed with 0 deviations and no baseline entry.                       |
| File size          | `product-site-visibility-section.tsx` 81 lines; `admin-products.api.ts` 173 (limit 200); `site-model.ts` 120.                                                                                            |
| Responsibilities   | Texts and options are pure functions in `model/` with specs (`describeSiteVisibility`, `siteVisibilityOptions`, `siteVisibilityNote`); the info card only renders the text.                              |
| API path           | Typed `apiClient` through `apiCall`; the details schema validates the new fields; contract synced from the backend branch (re-sync from `master` after the KedrStore PR merges).                         |
| Access             | The section shows only with `canEditSlug` = `canEditCatalog` (Admin or Seo) = backend `CanManageSiteCatalog`; covered by `products-navigation.spec.tsx` (SC-004).                                        |
| Repeated submits   | The options are disabled while the request runs; the request sets a state, so no key.                                                                                                                    |
| Tests first        | Model, section and navigation specs written before the code; all focused tests pass (products feature 29, model 6).                                                                                      |

## Findings

| ID     | Severity | Finding                                                                                                                                                                                                                                                      | Status                                                                                              |
| ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| AF-001 | Low      | `product-site-visibility-section.tsx` holds the details query and the mutation next to its block (two data hooks). A controller hook would go to `feature/src/hooks/`, which already holds six production files and would need a split for one 20-line hook. | Accepted: one block, two `useState`, 81 lines; move to a hook when the hooks folder is split.       |
| AF-002 | Info     | No end-to-end journey for the switch.                                                                                                                                                                                                                        | Accepted: scenarios are covered by component and model specs; an E2E run needs the owner's consent. |

No open finding blocks delivery.
