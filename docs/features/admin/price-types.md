# Admin «Типи цін»

**Status:** implemented. Route: `/price-types`, menu «Каталог» → «Типи цін». A role with `catalog.price-types:view` reads the list; `catalog.price-types:edit` changes a currency (`useSectionAccess`). Backend: operations `getAdminPriceTypes` and `setAdminPriceTypeCurrency`, consumer projection [admin price types](../../contracts/catalog/admin-price-types.md). Requirements: [currency SDD](../../specs/admin/orders/004-currency-split-checkout/README.md) R-010.

- 1C sends prices without a currency. Each price type has its currency in KedrStore, set here; 1C updates only the name. A new type from 1C gets USD when its name contains «$».
- The [page](../../../libs/admin/price-types/feature/src/pages/price-types-page.tsx) shows one Data Grid with ID, name from 1C, and the currency pill; no paging (about fifteen types) and no bulk selection.
- The eye opens the [right panel](../../../libs/admin/price-types/ui/src/panels/price-type-panel.tsx) read-only with «Редагувати»; the pencil opens it in edit mode. The currency is a select (₴ Гривня / $ Долар); after a change the panel says what it does ([currencyChangeNote](../../../libs/admin/price-types/model/src/mappers/currency-change-note.ts)). «Зберегти» is locked while the request runs and when nothing changed.
- The server refuses USD for the site retail type (409); the panel keeps its reason. A success closes the panel, reloads the list, and shows a notice.
- [ProductPricesCard](../../../libs/admin/price-types/feature/src/components/product-prices-card.tsx) is the «Ціни» block of the [product card](products.md): every price type of the product, one column per currency, the site price marked ([SDD](../../specs/admin/warehouses/001-warehouses-stock-and-employees/README.md) R-004, [contract](../../contracts/catalog/admin-warehouses.md)).
- The currency decides how [orders](orders.md) split: lines of a dollar type go to a separate dollar order.

## Architecture

```mermaid
flowchart LR
    App[AppRouter] -->|guardSection catalog.price-types| Routes[priceTypesRoutes]
    Routes --> Page[PriceTypesPage]
    Page --> Hook[usePriceTypePanel]
    Page --> Grid[PriceTypesDataGrid]
    Page --> Panel[PriceTypePanel]
    Hook --> Api[price-types data-access]
    Page --> Api
    Api -->|GET /api/admin/price-types, PUT .../currency| Backend[KedrStore]
```

## Code structure

```text
libs/admin/price-types/
├── model/src/entities/price-type.ts                      # PriceType, currency change
├── model/src/{entities/product-price,mappers/price-columns}.ts # prices of one product by currency
├── model/src/mappers/currency-change-note.ts             # what a new currency changes
├── data-access/src/api/admin-price-types.api.ts          # list query, currency mutation, PriceTypes tag
├── data-access/src/{contracts,validators,mappers}/       # generated DTOs, zod schema, mapper
├── ui/src/tables/                                        # grid and columns (eye, pencil)
├── ui/src/panels/price-type-panel.tsx                    # view and edit modes
├── ui/src/components/price-columns.tsx                   # «Ціни» columns
└── feature/src/
    ├── components/product-prices-card.tsx                # block of the product card
    ├── price-types.routes.tsx                            # route with the edit-right hook from the app
    ├── pages/price-types-page.tsx                        # list, panel, notice
    ├── hooks/use-price-type-panel.ts                     # open mode, save with pending lock, error, notice
    └── errors/price-type-error-message.ts                # Ukrainian error sentences
```

## Tests

- `npx nx run admin-price-types-model:vite:test -- --run`
- `npx nx run admin-price-types-data-access:vite:test -- --run`
- `npx nx run admin-price-types-ui:vite:test -- --run` — grid actions, panel modes, saving lock.
- `npx nx run admin-price-types-feature:vite:test -- --run` — change, refused retail type, read-only role, load error.
