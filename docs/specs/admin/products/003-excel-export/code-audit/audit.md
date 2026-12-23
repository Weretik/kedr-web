# Feature audit: Admin «Експорт в Excel»

- **Scope:** `libs/admin/products/{model,data-access,ui,feature}`, `AdminEditPanel` in `libs/admin/shared/ui`, the contract snapshot and generated types.
- **Date:** 2026-12-23, after implementation, by skill `frontend-code-audit`.
- **Method:** static review of every changed file, structure and boundary checks, documentation check, lint, typecheck and focused tests of the changed projects. No local browser run.

## Step 0: quality targets

The client depends on the API read P95 ≤ 1 s (measured 328 ms, 2026-11-19); the backend builds the file for about 2 330 products in 0.2 s on a development machine. The project has no target for Admin screen load time (known gap, retail prices audit AF-001). The panel adds no request until the download: it uses the category list the page already loads.

## Checks

| Check              | Result                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------- |
| Boundaries         | One domain, no new cross-domain import; `ui` has no HTTP or router.                                           |
| Layers and folders | Role folders only, at most six files each; no baseline entry.                                                 |
| File size          | Every new component is under 150 lines and every other module under 200; `products-page.tsx` 148.             |
| Responsibilities   | Tree and selection rules are pure functions with specs; the choice and the download are two controller hooks. |
| API path           | Typed `apiClient` through `apiRequest`.                                                                       |
| Access             | The same section permission as the list on both sides; a view-only role is covered by a spec.                 |
| Repeated submits   | A read with a pending lock; no key.                                                                           |

## Findings

| ID     | Severity | Finding                                                                                                                             | Status                                                                  |
| ------ | -------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| AF-001 | Medium   | `products-page.tsx` grew over 150 lines.                                                                                            | Fixed: the button takes the category query as one prop.                 |
| AF-002 | Low      | `AdminEditPanel` drew its bottom border in the text colour, since `borderTop` came after `borderColor`.                             | Fixed for every panel.                                                  |
| AF-003 | Low      | While a search hides a ticked subcategory, `aria-checked` of its parent row follows the visible rows; the checkbox itself is right. | Accepted: the library computes it; «Вибрано: …» names the whole choice. |
| AF-004 | Info     | Two lint errors `react-hooks/set-state-in-effect` in `product-details-content.tsx` and `category-filter-autocomplete.tsx`.          | Out of scope: both files are unchanged and had them before.             |

No open finding blocks delivery.
