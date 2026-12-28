# Admin Products

**Status:** implemented. Routes: `/catalog` and `/catalog/:productSlug`. Requirements and checks: [read-only browsing SDD](../../specs/admin/products/001-read-only-product-browsing/README.md); composition rules: [Admin standard](../../standards/admin/list-detail-pages.md).

- The [list](../../../libs/admin/products/feature/src/pages/products-page.tsx) has modes “Усі товари”, “Без фото” (`withoutPhoto=true`: no linked photo), “На сайті”, and “На сайті без фото” (the same as “Без фото” plus `exportToSite=true`); administrators also get “Видалені” ([DeletedProductsDataGrid](../../../libs/admin/products/ui/src/tables/grid/deleted-products-data-grid.tsx), search and paging only). [ProductsDataGrid](../../../libs/admin/products/ui/src/tables/grid/products-data-grid.tsx) sends supported search, filters, sorting, and pagination to the server; tab state is stored in the URL. Every tab shows the actual 1C stock in “Залишок”, whose header filter “Є / Немає” sends `hasStock`. Availability (the site rule `inStock`), sale, and novelty share one “Статус” column ([ProductsStatusCell](../../../libs/admin/products/ui/src/tables/status/products-status-cell.tsx)) on every tab: it marks only what needs attention (“Немає” when not available, “Акція”, “Новинка”; a muted dash otherwise). Its header is a multi-select filter ([ProductsStatusFilterHeader](../../../libs/admin/products/ui/src/tables/status/products-status-filter-header.tsx)) with “В наявності”, “Немає в наявності”, “Акція”, “Новинка”: ticked options combine (all must hold) and send `inStock`, `isSale`, `isNew`; the two availability options exclude each other. “Без фото” and “На сайті без фото” have no “Фільтри” panel and no price filter, but keep search, category, “Залишок”, and “Статус”. On the “На сайті” and “На сайті без фото” tabs the “Категорія” column is replaced by “Модель”: the model (product group) ID from the list row's `groupId`, a link to `/site-models/:id`, or a dash for a product without a model; the category filter above the table stays.
- [Details](../../../libs/admin/products/feature/src/pages/product-details-page.tsx) are read-only: product data, the photo and scheme, and the public address `/uk/product/{slug}`; they return to the previous list state. «Редагувати» in the header and the pencil in the list «Дії» open the same [edit panel](../../../libs/admin/products/feature/src/components/editing/product-edit-panel.tsx) under the [right panel rule](../../standards/admin/list-detail-pages.md#editing-in-the-right-panel). Names, prices, and stock come from 1С and are not edited. The list and details can add a product to the [current order set](orders.md) through an AppRouter callback. The details also show «Модель на сайті», a block the app passes through `renderSiteModel` from [site models](site-models.md): the product's model, or «Без моделі» with the shared «Додати в модель» and «Нова модель» panels. Below it, «Склад» comes through `renderStock` from [reports](reports.md) (`ProductStockSection`, only with `reports.sales:view`): the product's stock, cover, problem note, 24 months of sales with the end stock and the recommendation; a product without movement shows nothing.
- The list header shows actions the app passes through the `listActions` route option; today it is «Завантажити роздрібні ціни» from [retail prices from a file](retail-prices.md).
- **Stock by warehouse and prices** ([SDD](../../specs/admin/warehouses/001-warehouses-stock-and-employees/README.md)). The total in «Залишок» opens the stock by warehouse (route option `renderListStock`); the details show «Залишок по складах» and «Ціни» with every price type in its currency (`renderStockAndPrices`). The app passes both from [warehouses](warehouses.md) and [price types](price-types.md).
- «Експорт в Excel» in the same header ([SDD 003](../../specs/admin/products/003-excel-export/README.md)) opens the panel [ProductExportPanel](../../../libs/admin/products/feature/src/components/export/product-export-panel.tsx): every product, or categories ticked in a searchable collapsible tree with product counts. A category takes its subcategories; the panel opens with the category the list is filtered by. The `.xlsx` file from `GET /api/admin/products/export` holds the ID, the name, «На сайті» (the result, a manual choice wins over 1C), «Новинка» and «Акція». Everyone who sees «Товари» may download, a view-only role too.
- In the panel, «SEO-адмін» ([spec 003](../../specs/admin/users/003-seo-administrator/README.md)) changes the address with the shared `SlugEditCard`; the details page then moves to the new address (see [categories](categories.md)).
- «Показувати на сайті» ([SDD 002](../../specs/admin/products/002-manual-site-visibility/README.md)): the details show the result and its source («Так, як в 1С», «Ні (вручну) · в 1С: Так»); in the panel administrators and SEO specialists choose «Як в 1С» / «Так» / «Ні» in [ProductSiteVisibilitySection](../../../libs/admin/products/feature/src/components/editing/product-site-visibility-section.tsx), saved at once with `PUT /api/admin/products/{id}/site-visibility`. After the save the panel asks the site to drop its cached catalog (`useRefreshSiteMutation`, a documented cross-domain flow, errors ignored), so a hidden product leaves the site at once. The choice wins over 1C and the 1C sync keeps it; the site, the site models («на сайті вручну», «прибрано з сайту вручну» in the model's product rows) and the «На сайті» tabs use the result.
- The [photo and scheme block](../../../libs/admin/products/feature/src/components/editing/product-media-section.tsx) ([ProductMediaCard](../../../libs/admin/products/ui/src/components/media/product-media-card.tsx)) in the panel edits the product's gallery (up to 20 photos, order by arrows, first is the main one) and one scheme through `GET`/`PUT /api/admin/products/{id}/media`. Files are uploaded to the [media library](media.md) folders «Товари» and «Схеми» or picked there with [MediaPickerDialog](../../../libs/admin/media/ui/src/dialogs/media-picker-dialog.tsx); nothing is saved until «Зберегти». Manager, SEO specialist, and Admin can edit.
- [Products data access](../../../libs/admin/products/data-access/src/api/admin-products.api.ts) handles requests and mapping. Operations are described in the [products contract](../../contracts/catalog/admin-products.md) and [missing-photo products contract](../../contracts/catalog/missing-photo-products.md).

## Architecture

```mermaid
flowchart LR
    App[AppRouter] --> Routes[createProductsRoutes]
    Routes --> List[ProductsPage]
    Routes --> Detail[ProductDetailsPage]
    List --> Api[products data access]
    Detail --> Api
    Api --> Model[products model]
    List --> Grid[ProductsDataGrid]
    Detail --> Content[ProductDetailsContent]
    List -. add callback .-> App
    Detail -. add callback .-> App
    App --> Set[Current order set]
```

## Code structure

```text
libs/admin/products/
├── feature/src/products.routes.tsx               # routes and add callback
├── feature/src/pages/products-page.tsx           # list page composition
├── feature/src/pages/product-details-page.tsx    # read-only product details
├── feature/src/components/editing/product-edit-panel.tsx # right edit panel: photos, scheme, site visibility, address
├── feature/src/components/editing/product-site-visibility-section.tsx  # «Показувати на сайті»: as 1C, yes, no
├── feature/src/components/editing/product-media-section.tsx  # photo and scheme editing
├── feature/src/components/export/                # «Експорт в Excel» button and panel
├── feature/src/components/list/                  # page header, deleted products
├── feature/src/hooks/                            # list/ URL state and data; editing/ slug change, media editor and picker; export/ choice and download
├── feature/src/model/                            # URL ↔ list query, grid filters, add-to-order notice, export texts and file saving
├── data-access/src/api/admin-products.api.ts     # catalog requests
├── data-access/src/api/product-export.api.ts     # Excel file download, outside the store
├── data-access/src/mappers/                     # DTO → model projection
├── data-access/src/validators/                  # runtime schemas of media responses
├── model/src/                                   # product types, parameters, media set rules, site visibility texts, export tree and selection
└── ui/src/
    ├── tables/                                  # products and deleted grids, columns, sort, cells
    ├── tables/toolbar/                          # search, filter button, category tree picker
    ├── hooks/                                   # grid columns, filter panel width
    └── components/                              # detail blocks without HTTP; media/ photo tiles and card; export/ scope and category tree

libs/admin/shared/ui/src/lib/                    # layout/, feedback/, slug/, user/
```

## Tests

Spec files sit next to the code in each project. Focused runs:

- `libs/admin/products/data-access` (6 spec files): `npx nx run admin-products-data-access:vite:test -- --run`
- `libs/admin/products/model` (4 spec files): `npx nx run admin-products-model:vite:test -- --run`
- `libs/admin/products/feature` (9 spec files): `npx nx run admin-products-feature:vite:test -- --run`
- `libs/admin/products/ui` (7 spec files): `npx nx run admin-products-ui:vite:test -- --run`
- `libs/admin/shared/ui` (5 spec files): `npx nx run admin-shared-ui:vite:test -- --run`

- `libs/admin/media/ui` (picker dialog): `npx nx run admin-media-ui:vite:test -- --run`
- `apps/stack-e2e/src/admin/product-export.spec.ts` (CI, full stack): downloads the file
