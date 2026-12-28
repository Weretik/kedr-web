# 005 — Checkout product list and the customer's price types

- **Application:** Admin React (`apps/admin`); Mobile and the site are out of scope.
- **Status:** Implemented 2026-11-30 (branch `feat/checkout-product-list-price-types`); contract synced from KedrStore master after #289 merged.
- **Backend:** KedrStore spec sales/010 R-13: customer prices, quote lines and draft lines return `priceTypeId`, `priceTypeName`, `priceTypeRuleCategoryId` ([orders contract](../../../../contracts/sales/admin-order-workspace.md)).
- **Source:** the owner's choice of 2026-11-30 from the product list concepts: variant A on a computer, cards of variant B below 900 px, the «Типи цін клієнта» block; plus «Додати з каталогу» as the main button.

## Goal and scope

On the checkout the product name was squeezed into a narrow column (four or five lines), the product code was not shown, and nothing said which customer price type priced a product or why it is in dollars. The list gives the name the free width, shows the code, category and price type under it, and the «Клієнт» card lists the customer's price types.

**Out of scope:** changing a customer's price types (they come from 1C), search inside the order, a sticky bottom bar, the draft view page.

## Product rules

- **R-001.** From `md` (900 px) the lines are a table with narrow fixed columns «Кількість» (120 px), «Ціна, шт.» (108, «Ціна (роздріб)» without a customer), «± за шт.» (92), «Сума» (116) and a delete button (44); each width holds its widest content, so no cell overflows; «Товар» takes the rest, with no horizontal scroll. The product cell shows the name and only «Код <ID>» under it; the price type is added («Код 6 · РОЗНИЦА $») only when a category rule, not the customer's default type, priced the line, because the «Клієнт» card already lists the types. The stock sits under the quantity («є 14»); a shortage turns «є N» red. All errors of a line, «Є 18 шт., у замовленні 24» included, are written in their own full-width row under it (changed 23.12: the owner could not read a message wrapped inside a number column). (Changed 30.11 after the owner's review: the category and «(за замовч.)» were removed from the line.)
- **R-002.** Below `md` every line is a card: the name across the card with the same code line, a delete button, and labelled cells «Кількість», «± за шт.», «Ціна, шт.», «Сума» that wrap into two columns on a phone.
- **R-003.** A currency group header names the price types of its lines («*ОПТ $» or «*ОПТ $ — 2, РОЗНИЦА $ — 1»); «Без ціни» says «немає ціни в <тип>».
- **R-004.** With a discount or markup the customer price is struck through and the new price sits under it in red or green, both on the right edge; the adjustment field shows only «₴» or «$».
- **R-005.** With a customer chosen (checkout and draft editing) the «Клієнт» card shows «Типи цін клієнта»: the default type and each category rule with its currency; the rules this order uses come first with «N позицій у замовленні»; with more than four rules the unused ones fold under «Ще N правил клієнта»; a type without a currency says «валюту не задано»; loading shows a skeleton and a failed read offers «Повторити». Read only, with «Картка клієнта ↗».
- **R-006.** «Підсумок» sits on the right only from `xl` (1536 px); below it goes under the products.
- **R-007.** «Додати з каталогу» on the checkout is the main (contained) button.

## Acceptance scenarios

| ID         | Scenario                                                                                                                               | Test level |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **SC-001** | Given lines priced by a default type and a rule, the product cells read «Код P1» and «Код P2 · РОЗНИЦА $».                             | Component  |
| **SC-002** | Given a product without a price in its type, the «Без ціни» header says «немає ціни в *ОПТ $»; a hryvnia group names «ОПТ ГРН».        | Component  |
| **SC-003** | Given a screen narrower than 900 px, the lines are cards, not a table.                                                                 | Component  |
| **SC-004** | Given a chosen customer, the «Клієнт» card lists the default type and the rules with currencies and line counts; five rules fold four. | Component  |
| **SC-005** | Given the checkout, «Додати з каталогу» is contained, and the price types block appears only with a customer.                          | Component  |

## Design and file map

| Path                                                                                                   | State  | Responsibility                                                    |
| ------------------------------------------------------------------------------------------------------ | ------ | ----------------------------------------------------------------- |
| `libs/admin/orders/model/src/mappers/pricing/price-type-usage.ts`                                      | New    | Price types of a group; lines per default type and per rule       |
| `libs/admin/orders/model/src/mappers/pricing/line-pricing.ts`, `entities/orders-model.ts`              | Change | Category and price type of a line                                 |
| `libs/admin/orders/data-access/src/{validators,mappers}/orders.*`                                      | Change | Price type fields of customer prices, quote and draft lines       |
| `libs/admin/orders/ui/src/forms/order-lines/layout/*`                                                  | Change | Editor (table from md, cards below), row, card, table head        |
| `libs/admin/orders/ui/src/forms/order-lines/fields/*`                                                  | Change | Product cell, quantity with stock, unit price, adjustment field   |
| `libs/admin/orders/ui/src/components/currency-group-row.tsx`                                           | Change | Group header as a table row and as a heading above cards          |
| `libs/admin/orders/feature/src/{orders.routes.tsx,pages/new-order-page.tsx,pages/draft-edit-page.tsx}` | Change | `CustomerPriceTypes` slot, `xl` summary, contained catalog button |
| `apps/admin/src/app/slots/customer-price-types/*`                                                      | New    | «Типи цін клієнта» block from the clients domain                  |

## Traceability

| Scenario | Tests                                                                                   | Status |
| -------- | --------------------------------------------------------------------------------------- | ------ |
| SC-001   | `orders/ui/.../order-line-editor.spec.tsx`, `orders/model/.../line-pricing.spec.ts`     | Pass   |
| SC-002   | `orders/ui/.../order-line-editor.spec.tsx`, `orders/model/.../price-type-usage.spec.ts` | Pass   |
| SC-003   | `orders/ui/.../order-line-editor.spec.tsx`                                              | Pass   |
| SC-004   | `apps/admin/.../customer-price-types.spec.tsx`, `price-type-rules.spec.ts`              | Pass   |
| SC-005   | `orders/feature/.../new-order-page.spec.tsx`                                            | Pass   |

## Rollout

The new fields are optional in the Admin parser, so the Admin keeps working against an older backend (no types shown). Deploy after KedrStore spec sales/010 R-13; before merge the branch syncs the contract from the merged backend.
