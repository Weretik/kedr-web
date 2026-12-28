# 004 — Price type currency and checkout split by currency

- **Application:** Admin React (`apps/admin`); Mobile and the site are out of scope.
- **Status:** Implemented 2026-11-30 (branch `feat/price-type-currency-split-orders`); contract snapshot taken from the KedrStore branch working tree; re-sync with `npm run contracts:sync` after the backend merges.
- **Backend:** KedrStore branch `feat/price-type-currency-split-orders` (price type owns its currency; one checkout creates one 1C order per currency). Operations: `getAdminPriceTypes`, `setAdminPriceTypeCurrency`, and the new fields of the order workspace, overview, and customer reads ([orders contract](../../../../contracts/sales/admin-order-workspace.md), [price types contract](../../../../contracts/catalog/admin-price-types.md)).
- **Source:** the owner's agreed brief of 2026-11-30 and the checkout concept B («Таблиця з групами + липкий підсумок»).

## Goal and scope

Since 30.11 some 1C price types are in dollars. A customer can buy one category by a dollar type and another by a hryvnia type, so one checkout may hold lines in two currencies, while 1C takes an order's currency from its first line. The admin shows every amount in its own currency, never adds hryvnias to dollars, and sends a mixed checkout as two orders in one request. Staff set the currency of each price type on a new «Типи цін» page.

**Out of scope:** currency conversion, customer debt, the Mobile app, the public site (its retail type stays in hryvnias), the old `POST /api/admin/orders`.

## Product rules

- **R-001.** One money format for the admin: `formatMoney(amount, currency)` gives «1 250,00 ₴» and «12,50 $». Every hard-coded hryvnia formatter in `libs/admin/**` uses it; site screens (site orders, site models, retail prices in products) pass `'UAH'`.
- **R-002.** A line's currency is the currency of the customer's price type for its category; retail prices without a customer are hryvnias. Amounts of different currencies are never added and never joined with «+»; there is no «Разом» over all currencies.
- **R-003.** The checkout table is grouped by currency only when there is more than one group: a header row with the currency, the number of lines, and the group total; lines without a customer price form a «Без ціни» group first. A single currency looks like before, without group rows.
- **R-004.** The table has a «Залишок» column; only a quantity above the stock is marked («Є 18 шт., у замовленні 24»). The discount/markup field shows «₴/шт.» or «$/шт.»; the minimum unit price after a discount is 1 unit of the line's currency, and the messages name that currency.
- **R-005.** The «Підсумок» card sits on the right and sticks under the top bar from `lg`; below `lg` it goes under the table (no inner scroll). It shows the total and adjustment per currency, «2 замовлення в 1С — окремо у гривнях і в доларах. Суми не додаються.» only for a mixed set, the comment, the reason why «Оформити» is locked, «Оформити замовлення» or «Оформити 2 замовлення», and «Зберегти як чернетку».
- **R-006.** For a mixed set the confirmation says «Буде створено 2 замовлення» and lists both totals. One request with one `Idempotency-Key` creates both orders; after success the page opens the first order and the notice names both numbers with their currency.
- **R-007.** Drafts stay one document; their view and edit pages group lines by currency with a total per currency.
- **R-008.** Order lists, order details, and the dashboard's latest orders show each amount in the order's currency; order details link the other order of the same checkout («Парне замовлення»).
- **R-009.** Customer details show the currency next to each price type.
- **R-010.** «Типи цін» (menu «Каталог», `/price-types`) lists id, name, and currency of every 1C price type. The eye opens the right panel read-only; «Редагувати» or the pencil switch it to a currency select (UAH/USD) with a note on what the change does. Manager, Seo, and Admin edit, as the backend CanManageProducts policy; a role without `canEditPriceTypes` only looks; saving is locked while it runs; the server's reason (for example the site retail type must stay in hryvnias) stays in the panel. No bulk selection. Rate limit: the backend keeps the global limit for this cheap signed-in call.

## Acceptance scenarios

| ID         | Scenario                                                                                                                                        | Test level |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **SC-001** | Given a set with hryvnia and dollar lines, when the customer is chosen, then the table shows a group per currency with its own total.           | Component  |
| **SC-002** | Given a mixed set, the summary shows a total per currency and the two-orders note, and the button says «Оформити 2 замовлення».                 | Component  |
| **SC-003** | Given a mixed set, when the manager confirms, then one request creates both orders and the first order opens with both numbers in the notice.   | Component  |
| **SC-004** | Given a dollar line, when the manager types a discount that leaves less than 1 $, then the field explains the limit in dollars.                 | Component  |
| **SC-005** | Given no customer, the summary says «Оформлення недоступне: Оберіть клієнта.» and both actions are locked.                                      | Component  |
| **SC-006** | Given a mixed draft, its view shows a section and a total per currency.                                                                         | Component  |
| **SC-007** | Given an order of a split checkout, its details link the other order; lists and the dashboard show each amount in its currency.                 | Component  |
| **SC-008** | Given a manager on «Типи цін», when they set a type to USD, then the list reloads and a notice confirms; a refused retail type keeps the panel. | Component  |
| **SC-009** | Given a role without `canEditPriceTypes`, «Типи цін» shows no pencil and no «Редагувати»; Manager, Seo, and Admin may edit.                     | Component  |

## Design and file map

| Path                                                                                                       | State   | Responsibility                                                     |
| ---------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------ |
| `libs/admin/shared/money/src/lib/{currency,format-money}.ts`                                               | New     | Currency codes, names, signs; the one money formatter              |
| `libs/admin/shared/ui/src/lib/money/currency-pill.tsx`                                                     | New     | Neutral currency label used by orders, customers, and price types  |
| `libs/admin/orders/model/src/mappers/{lines/currency-groups,pricing/line-pricing,lines/stock-shortage}.ts` | New     | Group and total per currency; price, currency, and stock of a line |
| `libs/admin/orders/model/src/mappers/pricing/price-adjustment.ts`                                          | Change  | Adjustment parsing, minimum, and format in the line's currency     |
| `libs/admin/orders/data-access/src/{validators,mappers,api}/orders.*`                                      | Change  | Currency, totals, checkout result, linked orders                   |
| `libs/admin/orders/ui/src/forms/order-lines/*`                                                             | Change  | Grouped table, stock, quantity, currency suffix                    |
| `libs/admin/orders/ui/src/forms/checkout/*`                                                                | New     | «Підсумок» card and the locked-reason note                         |
| `libs/admin/orders/ui/src/components/{currency-totals,currency-group-row}.tsx`                             | New     | Totals per currency; group header row                              |
| `libs/admin/orders/ui/src/details/{document-lines-table,linked-order-links}.tsx`                           | New     | Grouped read-only lines; link to the pair order                    |
| `libs/admin/orders/feature/src/hooks/editor/use-checkout.ts`                                               | New     | Checkout page controller                                           |
| `libs/admin/orders/feature/src/hooks/pricing/use-line-pricing.ts`                                          | New     | Lines priced from quote, customer prices, catalog                  |
| `libs/admin/orders/feature/src/model/{checkout-blocker,checkout-totals,checkout-notice}.ts`                | New     | Locked reason, summary totals, success notice                      |
| `libs/admin/price-types/{model,data-access,ui,feature}`                                                    | New     | «Типи цін» domain                                                  |
| `libs/admin/orders/ui/src/{forms/checkout-form,forms/save-draft-form,dialogs/confirm-order-dialog}.tsx`    | Removed | Unused components with old texts                                   |

## Traceability

| Scenario | Tests                                                                                               | Status |
| -------- | --------------------------------------------------------------------------------------------------- | ------ |
| SC-001   | `orders/ui/.../order-line-editor.spec.tsx`, `orders/model/.../currency-groups.spec.ts`              | Pass   |
| SC-002   | `orders/ui/.../checkout-summary.spec.tsx`, `orders/feature/.../new-order-page.spec.tsx`             | Pass   |
| SC-003   | `orders/feature/.../new-order-page.spec.tsx`, `orders/data-access/.../orders.mapper.spec.ts`        | Pass   |
| SC-004   | `orders/model/.../price-adjustment.spec.ts`, `orders/ui/.../order-line-editor.spec.tsx`             | Pass   |
| SC-005   | `orders/feature/.../checkout-blocker.spec.ts`, `orders/feature/.../new-order-page.spec.tsx`         | Pass   |
| SC-006   | `orders/ui/.../order-document-view.spec.tsx`                                                        | Pass   |
| SC-007   | `orders/ui/.../order-document-view.spec.tsx`, `order-list-grid.spec.tsx`, `dashboard-page.spec.tsx` | Pass   |
| SC-008   | `price-types/feature/.../price-types-page.spec.tsx`, `price-types/ui/.../price-type-panel.spec.tsx` | Pass   |
| SC-009   | `price-types/feature/.../price-types-page.spec.tsx`, `core/auth/.../session-user.spec.ts`           | Pass   |

## Rollout

Deploy after the KedrStore change: the frontend requires `currency` on orders, quote lines, customer prices and price types, `totals` on quotes and drafts, and `orders` on the checkout result. Before merge the branch syncs the contract (`npm run contracts:sync`) from the merged backend.
