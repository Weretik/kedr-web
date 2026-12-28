# React Admin orders

**Status:** implemented in React Admin. Routes: `/orders`, `/orders/new`, `/orders/:orderId`, `/orders/drafts/:draftId`, and draft editing. 1C delivery: KedrStore platform spec 006 (orders go to 1C through the shared outbox). Requirements and verification: [orders SDD](../../specs/admin/orders/001-order-workspace/README.md), [customer prices and discount/markup SDD](../../specs/admin/orders/003-customer-prices-and-adjustments/README.md), [currency and split checkout SDD](../../specs/admin/orders/004-currency-split-checkout/README.md), [checkout product list SDD](../../specs/admin/orders/005-checkout-product-list/README.md), [delivery date SDD](../../specs/admin/orders/006-delivery-date/README.md), and [customer panel SDD](../../specs/admin/clients/002-customer-orders/README.md).

## Flow and data

- **Menu.** In «Продаж» the item «Замовлення» opens the current order (`/orders/new`, the same page as the cart icon in the top bar) and «Історія замовлень» opens the lists (`/orders`, page title «Історія замовлень»); the history item is not highlighted on `/orders/new` ([navigation](../../../libs/admin/core/shell/src/navigation/menu/navigation-groups.tsx)).
- [Tables](../../../libs/admin/orders/feature/src/components/order-tables.tsx) have order and draft tabs, separate URL state, and server-side search, creation date range, sorting, and pagination. On a customer page, the query is restricted to that customer's ID, and the customer column and search are hidden from the order table. [Draft deletion](../../../libs/admin/orders/feature/src/hooks/list/use-draft-deletion.ts) is separate from table management. The same panel is used in [customer details](clients.md).
- The [local order set](../../../libs/admin/orders/feature/src/state/current-order-set.ts) receives products from the catalog and stores only productId, quantity, and the per-unit adjustment in browser storage; the checkout customer is kept next to it in [current-order-customer](../../../libs/admin/orders/feature/src/state/current-order-customer.ts) until submit, draft creation, or logout. Storage is per browser profile, not per account. Its item count appears in the MUI cart in the header. The [checkout page](../../../libs/admin/orders/feature/src/pages/new-order-page.tsx) (concept B) composes one controller, [useCheckout](../../../libs/admin/orders/feature/src/hooks/editor/use-checkout.ts): on the left the customer card and one «Товари» list, on the right the sticky [«Підсумок»](../../../libs/admin/orders/ui/src/forms/checkout/checkout-summary.tsx) card (from `xl` = 1536 px, under the top bar; below `xl` it goes under the products, no inner scroll, so product names keep the width). «Додати з каталогу» sits in the page header as the main (contained) button.
- **Product list (variant A + B, [SDD 005](../../specs/admin/orders/005-checkout-product-list/README.md)).** From `md` (900 px) a table with narrow fixed number columns («Кількість», «Ціна, шт.», «± за шт.», «Сума») and the product taking the rest of the width, without horizontal scroll: the name and only «Код <ID>» under it ([OrderLineProduct](../../../libs/admin/orders/ui/src/forms/order-lines/fields/order-line-product.tsx)); the price type is added only when a category rule priced the line. The stock sits under the quantity («є 14»). Below `md` every line is a [card](../../../libs/admin/orders/ui/src/forms/order-lines/layout/order-line-card.tsx) with the name across it and labelled numbers. Group headers also name the price types of the group, and «Без ціни» says which type has no price ([priceTypeSummary](../../../libs/admin/orders/model/src/mappers/pricing/price-type-usage.ts)).
- **Customer price types.** Once a customer is chosen (checkout and draft editing), the «Клієнт» card shows «Типи цін клієнта» through the app slot [CustomerPriceTypes](../../../apps/admin/src/app/slots/customer-price-types/customer-price-types.tsx): the default type and each category rule with its currency, the rules this order uses first with their line counts ([priceTypeUsage](../../../libs/admin/orders/model/src/mappers/pricing/price-type-usage.ts)); more than four rules fold the unused ones under «Ще N правил клієнта». Read only, with a link to the customer card.
- **Stock by warehouse** ([SDD](../../specs/admin/warehouses/001-warehouses-stock-and-employees/README.md) R-005). Under each line of the checkout and of an edited draft [OrderLineWarehouses](../../../libs/admin/orders/ui/src/forms/order-lines/fields/order-line-warehouses.tsx) names the warehouses that hold the product with their quantities; [OrderStockNote](../../../libs/admin/orders/ui/src/forms/order-lines/layout/order-stock-note.tsx) says once when 1C sent them. The app slot `useWarehouseStock` asks for all products in one request. It is information only: a failed request does not block the order.
- **Currencies.** Each price type has a currency (UAH or USD, set on [«Типи цін»](price-types.md)); a line takes the currency of the customer's price type for its category, retail prices without a customer are hryvnias. [useLinePricing](../../../libs/admin/orders/feature/src/hooks/pricing/use-line-pricing.ts) prices every line with [priceLine](../../../libs/admin/orders/model/src/mappers/pricing/line-pricing.ts) (quote → last quote → customer price → retail) and [currencyGroups](../../../libs/admin/orders/model/src/mappers/lines/currency-groups.ts) groups and totals them per currency; amounts in different currencies are never added. With more than one group the [line editor](../../../libs/admin/orders/ui/src/forms/order-lines/layout/order-line-editor.tsx) shows a header row per group (currency, line count, group total; lines without a customer price first as «Без ціни»); a single currency has no group rows. Money is formatted by `formatMoney` from `@admin/shared/money` («1 250,00 ₴», «12,50 $»).
- **Summary and split.** «Підсумок» shows a total and adjustment per currency ([checkoutTotals](../../../libs/admin/orders/feature/src/model/checkout-totals.ts): the confirmed quote, otherwise «(попередньо)»), «2 замовлення в 1С — окремо у гривнях і в доларах. Суми не додаються.» only for a mixed set, the comment, the reason why «Оформити» is locked ([checkoutBlocker](../../../libs/admin/orders/feature/src/model/checkout-blocker.ts): no products, no customer, a product without a customer price, a wrong discount, a running or failed calculation), «Оформити замовлення» or «Оформити 2 замовлення», and «Зберегти як чернетку». For a mixed set the confirmation says «Буде створено 2 замовлення» with both totals. One request with one `Idempotency-Key` creates one order per currency; the page opens the first order and the notice names every number with its currency ([checkoutNotice](../../../libs/admin/orders/feature/src/model/checkout-notice.ts)).
- **Delivery date.** «Підсумок» has an optional calendar field «Дата доставки» ([DeliveryDateField](../../../libs/admin/orders/ui/src/forms/checkout/delivery-date-field.tsx)), from today on; it goes to every order of the checkout and to «Дата дост.» in 1C, and order details show it in the «Документ» card. Drafts do not keep it.
- **Prices, stock, and discount/markup.** With a customer chosen, the line editor shows «Ціна клієнта» from [customer prices](../../../libs/admin/orders/feature/src/hooks/pricing/use-customer-prices.ts) (the customer's category rule, inherited by subcategories; independent of stock) with their currency; without one it shows «Ціна (роздріб)» from the catalog. The «Залишок» column shows the catalog stock; only a quantity above it is marked («Є 18 шт., у замовленні 24»). Each line has a «Знижка/Націнка за шт.» field with the suffix «₴/шт.» or «$/шт.» ([price-adjustment](../../../libs/admin/orders/model/src/mappers/pricing/price-adjustment.ts)): minus is a discount (red), plus or a bare number a markup (green). A discount may not take the unit price below 1 unit of the line's currency (1 ₴ or 1 $); the line explains why. Every error of a line (discount/markup, typed amount, quantity above the stock) is written at full width under the line, or at the bottom of its card, and the field stays red; never as text under a narrow field. The adjustment goes to the server quote, drafts, and the order; 1C receives only amounts. Blocking errors appear in a pinned [PageIssues](../../../libs/admin/shared/ui/src/lib/feedback/page-issues.tsx) block with the server's reason ([quote errors](../../../libs/admin/orders/feature/src/errors/quote-error-message.ts)); after an order or draft is saved, the next page shows a success notice ([route notice](../../../libs/admin/shared/routing/src/lib/route-notice.ts)), as set by the [feedback rules](../../standards/admin/feedback-and-errors.md). Details show a per-unit adjustment column when a line has one, and the order list shows the order's total adjustment, each in the order's currency.
- **Site orders** (KedrStore spec sales/009, R-015, 2026-11-27). An order made from a site order shows the column «З сайту» with the site order number (`№ 52992220`) as a link to [«Замовлення з сайту»](site-orders.md) ([site-order-link](../../../libs/admin/orders/ui/src/components/site-order-link.tsx)); the click opens the site order, not the order. A manager's order leaves the cell empty. Order details show the same link in the «Документ» card as «Замовлення з сайту».
- **1C status.** The order table keeps one «1C» column with the Ukrainian label ([order-status-chip](../../../libs/admin/orders/ui/src/components/order-status-chip.tsx)): «Очікує відправлення», «Заплановано повтор», «Прийнято в 1С», «Помилка обробки в 1С», «Потрібна перевірка». Only a problem gets a line under the label ([order-sync-note](../../../libs/admin/orders/ui/src/components/order-sync-note.tsx)): the 1C refusal or the last error, the number of attempts and the next automatic attempt; a click on that line opens the whole error text (for a SOAP fault «FaultException: …» with 1C's reason) without opening the order; a good state shows nothing extra. Order details show the card «Стан відправлення» ([order-sync-card](../../../libs/admin/orders/ui/src/details/order-sync-card.tsx)) with the 1C document, the reason, attempts, last and next attempt. For «Помилка обробки в 1С» and «Потрібна перевірка» it offers «Повторити», which opens the right-side [retry panel](../../../libs/admin/orders/feature/src/components/order-sync-retry-panel.tsx): the manager writes what was fixed (required, up to 500 characters) and the order goes back in the queue (`POST /api/admin/orders/{orderId}/sync/retry`, [order-sync.api](../../../libs/admin/orders/data-access/src/api/order-sync.api.ts)); the next scheduler run sends it with the same number. For «Заплановано повтор» the card offers «Надіслати зараз» instead ([send-now button](../../../libs/admin/orders/feature/src/components/order-sync-send-now-button.tsx), KedrStore platform spec 006 R-015, 2026-11-27): one press sends the same retry request with the reason «Надіслати зараз», the waiting attempt becomes due at once (attempts kept) and the next run of «Відправка замовлень в 1С» sends it within about 5 minutes instead of after the pause; the button is locked while the request runs and a 409 asks to refresh. The button is locked while the request runs; a 409 means the order was accepted or queued meanwhile.
- A saved draft can be viewed, changed, deleted, or reused. The source draft remains after reuse. A draft stays one document with mixed lines; its view ([document lines](../../../libs/admin/orders/ui/src/details/document-lines-table.tsx)) and edit page group the lines by currency with a total per currency.
- **Orders of one checkout.** Each order has its currency and the `checkoutId` of its checkout; lists, details, and the dashboard show amounts in that currency, and details link the other order of the same checkout as «Парне замовлення» ([linked-order-links](../../../libs/admin/orders/ui/src/details/linked-order-links.tsx)).
- If a quote rejects a quantity because of current stock, the page shows the server message with the product name and available and requested quantities; the current set remains available for correction.
- The separate [Admin API](../../contracts/sales/admin-order-workspace.md) defines records, versions, idempotency, and errors. The UI follows the [list and detail page standard](../../standards/admin/list-detail-pages.md).

**Limitation:** the local set is cleared on explicit sign-out, but the current session does not provide a stable account ID for separate browser-storage keys. Changing accounts without signing out in the same browser profile can leave the previous session's set.

## Structure diagram

```mermaid
flowchart LR
    App[AppRouter] --> Routes[createOrdersRoutes]
    App --> ProductRoutes[createProductsRoutes]
    ProductRoutes -. add product .-> Local[Current local order set]
    Routes --> Tables[OrderTables]
    Routes --> Checkout[NewOrderPage + useCheckout]
    Checkout --> Pricing[useLinePricing: quote, customer prices, catalog]
    Checkout --> Summary[CheckoutSummary]
    Routes --> Draft[Draft details and editing]
    Checkout --> Local
    Draft --> Local
    Tables --> Api[orders data-access]
    Checkout --> Api
    Draft --> Api
    Api --> Backend[Admin order workspace API]
    App --> Clients[createClientsRoutes]
    App --> Panel[CustomerOrdersPanel]
    Clients -. render callback .-> Panel
    Panel --> Tables
```

## Code structure

```text
libs/admin/orders/
├── model/src/entities/orders-model.ts        # page, quote, draft, checkout result, currency totals
├── model/src/mappers/pricing/price-adjustment.ts     # parse, format, apply a per-unit discount/markup in the line currency
├── model/src/mappers/pricing/line-pricing.ts         # price source priority, currency, stock, line issue
├── model/src/mappers/lines/currency-groups.ts      # group and total lines per currency, split check
├── model/src/mappers/lines/{stock-shortage,positions-label,line-errors}.ts # «Є 18 шт., у замовленні 24», «3 позиції»
├── data-access/src/
│   ├── api/                                  # Admin endpoints, RTK Query tags, conflict mapping
│   ├── validators/orders.schemas.ts          # runtime validation (zod)
│   └── mappers/                              # validated DTO → model
├── feature/src/
│   ├── orders.routes.tsx                     # routes and CustomerOrdersPanel
│   ├── components/order-tables.tsx           # tabs, URL, and server requests
│   ├── components/order-sync-retry-panel.tsx # «Повторити»: reason, retry request, conflict message
│   ├── components/order-sync-send-now-button.tsx # «Надіслати зараз» for a scheduled retry
│   ├── pages/                                # checkout, order/draft details, editing
│   ├── hooks/editor/                         # useCheckout, submit, draft save, draft edit form
│   ├── hooks/pricing/                        # quote, customer prices, line pricing
│   ├── hooks/list/                           # list URL state, rows, search, draft deletion
│   ├── model/                                # locked reason, summary totals, success notice, order lines
│   ├── dialogs/                              # separate delete and reuse confirmations
│   └── state/current-order-set*.ts           # local set, multi-tab coordination, storage format
└── ui/src/
    ├── components/order-status-chip.tsx      # 1C code → Ukrainian label and tone; which states can be retried
    ├── components/order-sync-note.tsx        # reason and attempts of a problem under the label
    ├── components/site-order-link.tsx        # «№ 52992220» link to the site order an order was made from
    ├── tables/                               # grid, columns, sort, row actions, toolbar
    ├── components/currency-totals.tsx        # totals per currency, never one sum
    ├── components/currency-group-row.tsx     # group header row: currency, count, total
    ├── details/                              # document display, grouped lines, pair order link, «Стан відправлення» card
    ├── forms/order-lines/layout/             # editor (table from md, cards below), line row, line card, table head
    ├── forms/order-lines/fields/             # product name and code, quantity and stock, unit price, adjustment field
    └── forms/checkout/                       # «Підсумок» card and the locked-reason note
```

Customer selection is provided by the app slot [CustomerPicker](../../../apps/admin/src/app/slots/customer-picker/customer-picker.tsx) (paging in `use-customer-options.ts`, page merging in `customer-options.ts`), the customer's price types by the slot [CustomerPriceTypes](../../../apps/admin/src/app/slots/customer-price-types/customer-price-types.tsx) (rule order in `price-type-rules.ts`). Products are added on the shared [picker page](../../../libs/admin/orders/feature/src/pages/product-picker-page.tsx) (`/orders/pick-products` for the order set, `/orders/drafts/:draftId/pick-products` for an edited draft; unsaved draft edits live in [session state](../../../libs/admin/orders/feature/src/state/draft-edit-session.ts)). To show names and base prices during checkout, `admin-orders-feature` also reads the catalog through `admin-products-data-access`; feature → data-access dependencies across domains are permitted. Orders has no other direct imports from the clients or products domains.

## Tests

Spec files sit next to the code in each project. Focused runs:

- `apps/admin` (3 spec files): `npx nx run admin:vite:test -- --run`
- `libs/admin/orders/data-access` (1 spec file): `npx nx run admin-orders-data-access:vite:test -- --run`
- `libs/admin/orders/feature` (15 spec files): `npx nx run admin-orders-feature:vite:test -- --run`
- `libs/admin/orders/ui` (8 spec files): `npx nx run admin-orders-ui:vite:test -- --run`
- `libs/admin/orders/model` (5 spec files): `npx nx run admin-orders-model:vite:test -- --run`
- `libs/admin/shared/money` (2 spec files): `npx nx run admin-shared-money:vite:test -- --run`
