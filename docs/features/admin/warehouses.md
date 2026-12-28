# Admin «Склади» and stock by warehouse

**Status:** implemented. Route: `/warehouses`, menu «Каталог» → «Склади». `catalog.warehouses:view` reads the list, `catalog.warehouses:edit` changes a description (`useSectionAccess`). Contract: [admin warehouses](../../contracts/catalog/admin-warehouses.md). Requirements: [SDD](../../specs/admin/warehouses/001-warehouses-stock-and-employees/README.md).

- The [page](../../../libs/admin/warehouses/feature/src/pages/warehouses-page.tsx) lists name and code from 1C, our description, and the number of products with stock. Search by name, code, or description runs in the browser: 1C has about twenty warehouses.
- The eye opens the [right panel](../../../libs/admin/warehouses/ui/src/panels/warehouse-panel.tsx) read-only with «Редагувати»; the pencil opens it in edit mode. Only the description (up to 500 characters) is edited; 1C never changes it.
- [WarehouseStockButton](../../../libs/admin/warehouses/feature/src/components/warehouse-stock-button.tsx) is the total in the [products](products.md) list: a click loads and shows the stock by warehouse. [WarehouseStockCard](../../../libs/admin/warehouses/feature/src/components/warehouse-stock-card.tsx) is the block of the product card. Both show only warehouses that hold the product.
- [Orders](orders.md) show the same stock under each line through the app slot [useOrderWarehouseStock](../../../apps/admin/src/app/slots/warehouse-stock/use-order-warehouse-stock.ts).
- The data comes from the tasks «Склади з 1С» and «Залишки по складах з 1С» in [«Фонові задачі»](background-tasks.md); every block shows when 1C last refreshed it.

## Architecture

```mermaid
flowchart LR
    App[AppRouter] -->|guardSection catalog.warehouses| Page[WarehousesPage]
    App -->|slot| List[Products list: WarehouseStockButton]
    App -->|slot| Card[Product card: WarehouseStockCard]
    App -->|slot| Orders[Order lines: useOrderWarehouseStock]
    Page --> Api[warehouses data-access]
    List --> Api
    Card --> Api
    Orders --> Api
    Api -->|/api/admin/warehouses, /api/admin/warehouse-stocks| Backend[KedrStore]
```

## Code structure

```text
libs/admin/warehouses/
├── model/src/entities/                       # Warehouse, stock of a product by warehouse
├── model/src/mappers/                        # search, quantity format and total
├── data-access/src/api/                      # list, description, stock of up to 200 products
├── data-access/src/{contracts,validators,mappers}/ # generated DTOs, zod schemas, mapper
├── ui/src/tables/                            # grid and columns (eye, pencil)
├── ui/src/panels/warehouse-panel.tsx         # view and edit modes
├── ui/src/components/                        # stock-bars (card), stock-line-list (list)
└── feature/src/
    ├── warehouses.routes.tsx                 # /warehouses
    ├── pages/warehouses-page.tsx             # list, search, panel, notice
    ├── hooks/use-warehouse-panel.ts          # open mode, save with pending lock
    ├── components/                           # stock button, card, and their shared states
    └── errors/warehouse-error-message.ts     # Ukrainian error sentences
apps/admin/src/app/slots/warehouse-stock/     # joins stock with products, prices, and orders
```

## Tests

- `npx nx run admin-warehouses-model:vite:test -- --run`
- `npx nx run admin-warehouses-data-access:vite:test -- --run`
- `npx nx run admin-warehouses-ui:vite:test -- --run`
- `npx nx run admin-warehouses-feature:vite:test -- --run`
- `npx nx run admin:vite:test -- --run` — app slots
