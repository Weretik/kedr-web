# 001 — Warehouses, stock by warehouse, all prices and 1C employees

- **Application:** Admin React (`apps/admin`)
- **Status:** Implemented 2026-12-28 (branch `feat/warehouse-stock-admin-view`)
- **Backend:** KedrStore specs `catalog/017-warehouses-and-stock` and `sales/012-one-c-employees` (PR #329)
- **Source:** owner request of 2026-12-28; the owner chose layout variant A for every screen

## Product rules

- **R-001.** «Каталог» → «Склади» lists the 1C warehouses: name and code from 1C, our own description, and how many products have stock. Only the description is edited, in the right panel; 1C never overwrites it.
- **R-002.** «Товари» keeps the total stock. A click on the number opens the stock by warehouse, loaded only then. A product without stock has nothing to open.
- **R-003.** The product card shows only the warehouses that hold the product, the largest quantity first, with the total.
- **R-004.** The product card shows every price type of the product in a separate block, one column per currency; amounts are never converted or added. The price shown on the site is marked. The purchase price comes only to a role with `extra.purchase-prices`; the backend leaves it out for the others.
- **R-005.** Checkout and draft editing show under every line how much each warehouse holds, and once per list when 1C sent the quantities. It is information: it does not block or split the order. When the request fails, the order can still be sent.
- **R-006.** «Система» → «Співробітники 1С» shows code, name, phone, and email exactly as 1C sends them; read-only.
- **R-007.** «Створити користувача» appears for an employee with an email that no user has. It opens «Новий користувач» filled in with the name and email; the administrator picks the role and the password. Without an email the row says «Немає email»; with a used one, «Вже є користувачем». A role without `system.users:edit` does not see the column.
- **R-008.** Every block says when 1C last refreshed the data, or «З 1С ще не оновлювали».
- **R-009.** The public site and the mobile app do not show stock by warehouse.

## File-role map

| Path                                                         | Responsibility                                                                            |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| `libs/admin/warehouses/{model,data-access}`                  | warehouse and stock types, search, quantities; list, description, stock of asked products |
| `libs/admin/warehouses/ui`                                   | grid, panel, stock bars (card), stock lines (list)                                        |
| `libs/admin/warehouses/feature`                              | page, panel state, `WarehouseStockButton`, `WarehouseStockCard`                           |
| `libs/admin/price-types/{model,data-access,ui,feature}`      | R-004: `priceColumns`, product prices query, `PriceColumns`, `ProductPricesCard`          |
| `libs/admin/one-c-employees/*`                               | R-006, R-007: list, search, `userCreation`, page                                          |
| `libs/admin/products/{ui,feature}`                           | slots `renderListStock` and `renderStockAndPrices`                                        |
| `libs/admin/orders/{model,ui,feature}`                       | `OrderWarehouseStock`, line warehouses, sync note, slot `useWarehouseStock`               |
| `libs/admin/users/{ui,feature}`                              | initial values of the new user form, `StaffFromContactPanel`                              |
| `libs/admin/shared/ui`                                       | `OneCSyncNote`                                                                            |
| `apps/admin/src/app/slots/{warehouse-stock,one-c-employees}` | joins the domains; no domain imports another domain's feature                             |
| `libs/admin/core/shell`                                      | two menu items                                                                            |

## Rollout

Backend first, then `npm run contracts:sync`, then the admin. After the deploy an administrator runs «Повне оновлення з 1С» once, switches on the three new tasks in «Фонові задачі», and gives roles the right to «Склади» in «Ролі та доступ».

## Verification

Focused tests, typecheck, and lint of the touched Admin projects; `architecture:structure`, `architecture:boundaries`, `contracts:check`, `docs:check`. The screens were rendered with test data in the light and dark themes. Not checked against the live 1C service.

## Final audit (frontend-code-audit, 2026-12-28)

- **Boundaries, folders, file size:** both structure checks pass with no new deviation; domains meet only in app slots.
- **Access:** routes use `catalog.warehouses` and `system.one-c-employees`; editing follows `useSectionAccess`; the stock request is open to `catalog.products`, `sales.orders`, and `catalog.warehouses`, so every screen that shows it may ask for it.
- **Repeated submits:** the description sets a target value and the panel locks while saving; creating a user keeps the existing lock, and the backend refuses a used email (409). No `Idempotency-Key` is needed.
- **Requests:** checkout asks once for all products of the set; the list asks only for the opened product.
- **AF-1 (Medium, fixed):** the create-user panel took the read-only access of its page, so it could not be saved; it now takes the access of «Користувачі».
- **AF-2 (Low, fixed):** row dividers in the stock and price lists were drawn in the text colour, because the `borderTop` shorthand reset `borderColor`.
- **AF-3 (Low, accepted):** one stock request takes at most 200 products. A larger order set shows «Залишки по складах не завантажились» and can still be sent.
