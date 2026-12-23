# 003 — «Експорт в Excel»

- **Client:** React Admin (`apps/admin`)
- **Domain:** products (`libs/admin/products`)
- **Backend:** KedrStore spec `catalog/015-product-excel-export` (contract source of truth)
- **Status:** Accepted by the owner 2026-12-23 («Да делаем так» to the concept pictures: header button, right panel, file)
- **Source:** owner request of 2026-12-23: download the products as an Excel table with the ID, the name, «На сайті», «Новинка», «Акція», for all products or for chosen categories

## Goal and scope

Given the page «Каталог товарів», when a person presses «Експорт в Excel», ticks one or several categories (or leaves «Усі товари») and presses «Завантажити Excel», then the browser downloads an `.xlsx` file with exactly those products.

**Out of scope:** prices, stock and other columns; choosing columns; the search and column filters of the list; the mobile app.

## Rules

- **R-001.** The button stands in the page header next to «Завантажити роздрібні ціни», for everyone who sees «Товари». It opens the right panel «Експорт товарів в Excel»; the subtitle names the columns.
- **R-002.** «Усі товари» or «Вибрані категорії». The second shows a search with a magnifier and a collapsible category tree with checkboxes and product counts.
- **R-003.** Ticking a category ticks its subcategories. A category becomes ticked by its subcategories only when it has no products of its own; otherwise it stays «partly chosen», so the file never gets products nobody chose. A click on a final category's name ticks it, on another one opens it.
- **R-004.** The search shows matching categories with their parents and branches, opened; it never changes the choice, and a hidden choice still marks its parent.
- **R-005.** «Вибрано: …» names up to five highest ticked categories and «і ще N»; «Зняти вибір» clears it. The bottom line says how many products the file will hold.
- **R-006.** The panel opens with the category the list is filtered by, otherwise with «Усі товари».
- **R-007.** «Завантажити Excel» is disabled while nothing (or only empty categories) is chosen, and shows a loader while the file is made; the panel cannot be closed then. It stays open afterwards, so files for several categories can be made one after another. The file is named `kedr-tovary-<Kyiv date>.xlsx`.
- **R-008.** Errors are shown in the panel: the server's reason for a deleted category, «Забагато завантажень поспіль…» (429), otherwise «Не вдалося завантажити файл. Спробуйте ще раз.» Without the category list, «Усі товари» still works.
- **R-009.** The download is a read: one at a time, no request key ([idempotency rules](../../../../standards/shared/idempotency-rules.md)).

## Scenarios

| ID         | Scenario                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------ |
| **SC-001** | A view-only role downloads every product.                                                  |
| **SC-002** | Ticked categories are sent once each by their highest category; nothing ticked → disabled. |
| **SC-003** | With the list filtered by «Замки» the panel opens with «Замки» ticked and its count.       |
| **SC-004** | Searching another category keeps the choice.                                               |
| **SC-005** | A failed download shows the error and saves nothing.                                       |

## Decisions

- The file is made by the backend: `products/all` would send prices and stock to the browser and need an Excel library in the bundle.
- The download is a plain `apiRequest` call, since a `Blob` does not belong in the RTK Query store.
- The tree's own selection propagation is off: it sees only rendered rows, so a search would change what a parent means. The rule lives in `model/` with specs.
- `feature/src/components` and `hooks` reached six files and are split into `list/`, `editing/`, `export/`.

## File-role map

| Role        | File                                                                                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contract    | `docs/contracts/openapi/openapi.json`, `libs/shared/api-contracts/src/generated/kedr-api.ts` (synced)                                                     |
| Model       | `entities/product-export.ts`; `mappers/product-export-tree.ts`, `mappers/product-export-selection.ts` (+ specs); `ProductCategoryOption.productCount`     |
| Data access | `api/product-export.api.ts` (+ spec); `productCount` in the category schema and mapper                                                                    |
| UI          | `components/export/`: `product-export-scope-field.tsx`, `product-export-categories.tsx` (+ spec), `product-export-tree.tsx`                               |
| Feature     | `components/export/` (button + spec, panel), `hooks/export/` (choice, download), `model/product-export-text.ts`, `model/product-export-file.ts` (+ specs) |
| Shared UI   | `AdminEditPanel`: `viewerActions` for a download; the bottom border uses the divider colour                                                               |
| E2E         | `apps/stack-e2e/src/admin/product-export.spec.ts`                                                                                                         |

[Audit](code-audit/audit.md)
