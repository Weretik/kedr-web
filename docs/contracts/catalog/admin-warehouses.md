# Admin warehouses, stock and product prices consumer contract

## Machine contract

- OpenAPI: [OpenAPI snapshot](../openapi/openapi.json)
- Operations: `getAdminWarehouses` (`GET /api/admin/warehouses`), `setAdminWarehouseDescription` (`PUT /api/admin/warehouses/{warehouseId}/description`), `getAdminProductWarehouseStocks` (`GET /api/admin/warehouse-stocks`), `getAdminProductPrices` (`GET /api/admin/products/{productId}/prices`)
- Consumers: `@admin/warehouses/data-access` ([«Склади»](../../features/admin/warehouses.md), [products](../../features/admin/products.md), [orders](../../features/admin/orders.md)) and `@admin/price-types/data-access` (prices on the product card)
- Backend source: KedrStore spec catalog/017

## Projection

- Warehouses: `{ syncedAt, items: [{ id, name, description, productCount }] }`; the Admin keeps the server order. The id is the 1C code and stays text (leading zeros).
- Description: body `{ description }`, up to 500 characters, null clears it; 204; the list reloads after success.
- Stock: `productIds` repeated 1–200 times; `{ syncedAt, items: [{ productId, warehouses: [{ warehouseId, warehouseName, quantity }] }] }`, only warehouses that hold the product, the largest first.
- Prices: every price type of the product with its currency; the purchase price is present only for a role with `extra.purchase-prices`.
- `syncedAt` is null until the first refresh from 1C.

## Repeats

No `Idempotency-Key`: the description sets a target value. The panel locks «Зберегти» while the request runs, and RTK Query does not retry mutations.
