# Admin order and draft consumer contract

## Source and operations

- Provider snapshots: [OpenAPI snapshot](../openapi/openapi.json) and [OpenAPI snapshot](../openapi/openapi.json).
- Provenance: [`SOURCE.md`](../openapi/SOURCE.md), KedrStore commit `b3797c1`.
- Operations: `getAdminWorkspaceOrders`, `getAdminWorkspaceOrderById`, `quoteAdminWorkspaceOrder`, `createAdminWorkspaceOrder`, `getAdminOrderDrafts`, `getAdminOrderDraftById`, `createAdminOrderDraft`, `updateAdminOrderDraft`, `deleteAdminOrderDraft`, `getAdminWorkspaceCustomerPrices`.
- Consumer: `@admin/orders/data-access`; `operations[...]` transport types are used only at this boundary, and responses undergo runtime validation and mapping to domain models.

These are separate Admin APIs that are currently available anonymously. The existing `/api/admin/orders` and `POST /api/admin/orders` operations for Mobile are not switched to these operations. Provider OpenAPI was changed locally; this repository's snapshot needs synchronization after the backend revision is committed.

## Lists and details

Both lists accept `page`, `pageSize`, `searchTerm`, exact `counterpartyId`, and `sort`. The UI keeps independent URL state for each tab and applies filters before server pagination. The record count comes from `pagedInfo.totalRecords`. Order search covers order number/customer; draft search covers title/customer. Available order sort fields are `createdAt`, `orderNumber`, `customerName`, `totalAmount`, and their reverse values; draft sort fields are `updatedAt`, `title`, `customerName`, and their reverse values.

Order details contain its number, customer, products, total, and 1C synchronization status. A draft has a separate `draftId`, title, note, and `version`, without an order number. In draft detail responses, `pricingStatus` is `Available` or `Unavailable`. With `Unavailable`, the total and row names/prices/amounts may be `null`; viewing remains available and the UI does not substitute an old price. The new `quoteAdminWorkspaceOrder` operation requires a complete current calculation, and its mapper rejects nullable prices.

## Writes and errors

For a quote with a quantity above current stock, the backend returns HTTP 400 `code=unavailable_product` and a `message` containing the product name and available/requested quantities. `apiCall` preserves this code in `ApiError.reason`; the checkout page displays the message so the user can adjust the quantity. The provider snapshot needs synchronization after the backend commit.

Order creation sends the customer, productId/quantity, `quoteFingerprint`, an optional comment, and a UUID `Idempotency-Key`. The server validates products/customer and recalculates the price. On `409 quote_changed`, the frontend shows the new quote and requires confirmation again. A retry of the same pending payload keeps the same key; changing the payload creates a new key.

Draft creation sends title, note, customer, productId/quantity, and `Idempotency-Key`; editing/deletion uses `If-Match: version`. A version `409` requires loading the current draft before a new action. Mutations invalidate the corresponding RTK Query list and detail tags. The local browser-storage product set is not a server draft and does not store prices or customer data.

Do not change DTOs or endpoints in this frontend without provider OpenAPI. The synchronization order is in the [contract workflow](../README.md).

`getAdminWorkspaceCustomerPrices` (`POST /api/admin/order-workspace/customer-prices`) returns the chosen customer's unit price for each requested product (`null` when it has none), without checking stock; checkout uses it to show «Ціна клієнта» before a full quote. Every input line (quote, order, draft) carries `priceAdjustment`, a per-unit UAH discount (negative) or markup; quote lines return `baseUnitPrice` and `priceAdjustment`, stored lines return `priceAdjustment`, and order list rows return `adjustmentAmount`. Order list rows and the order detail also return nullable `siteOrderId` and `siteOrderNumber`: the site order the order was made from (KedrStore spec sales/009, R-015), `null` for a manager's order. Invalid adjustments return `400 invalid_price_adjustment`; a discount that takes the unit price below 1 UAH returns `400 price_below_minimum` (a product cheaper than 1 UAH cannot be discounted). The messages of `unavailable_product`, `price_below_minimum`, and `invalid_price_adjustment` are Ukrainian text for the manager; the checkout shows them in the pinned error block ([feedback rules](../../standards/admin/feedback-and-errors.md)).

## Currency and split checkout (2026-11-30)

Every price type has a currency, `'UAH' | 'USD'` ([price types](../catalog/admin-price-types.md)); the Admin never converts or adds currencies.

- `getAdminWorkspaceCustomerPrices`: each price has `currency` (`null` with a `null` price).
- `quoteAdminWorkspaceOrder`: each line has `currency`; `totals: [{ currency, amount, adjustmentAmount }]` holds one entry per currency, hryvnias first. The legacy `totalAmount` (hryvnia lines only, for the old mobile app) is ignored by the Admin. The fingerprint includes each line's currency.
- `createAdminWorkspaceOrder`: one request and one `Idempotency-Key` create one order per currency in one transaction. The Admin reads `checkoutId` (null when replaying an order created before split checkout) and `orders: [{ orderId, orderNumber, currency, totalAmount, syncStatus }]` and ignores the legacy top-level fields (the first order). A replay returns all orders of the checkout.
- Draft detail: each line has `currency` (`null` without a price) and the draft has `totals` like the quote; `totalAmount` is legacy.
- Customer prices, quote lines and draft lines also return `priceTypeId`, `priceTypeName` and `priceTypeRuleCategoryId` (KedrStore spec sales/010 R-13): the customer's price type for the product and the category of the rule that chose it, `null` for the default type. A customer price names the type even without a price. The Admin parser treats the fields as optional.
- Order list and detail: each order has `currency` and nullable `checkoutId`; the detail also has `linkedOrders: [{ orderId, orderNumber, currency }]`, the other orders of the same checkout. Overview `latestOrders` items have `currency`.
- A discount may not take a unit price below 1 unit of the line's currency (1 ₴ or 1 $); the server message names the currency. The server appends «Гривнева заявка» or «Доларова заявка» (and the pair number for a split checkout) to the comment it sends to 1C, so it reserves 64 characters: the manager's comment is at most 936 characters.

## Delivery date (2026-12-28)

`createAdminWorkspaceOrder` takes an optional `deliveryDate` (`YYYY-MM-DD`, null when none; a past day answers 400), the same for every order of the checkout; the order detail returns it (KedrStore spec sales/011).
