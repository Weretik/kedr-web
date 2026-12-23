# Admin products consumer contract

## Machine contract

- OpenAPI: [OpenAPI snapshot](../openapi/openapi.json)
- Operations: `getAdminProducts`, `getAdminProductBySlug`, `changeAdminProductSlug`, `exportAdminProducts`
- Generated response: `operations['getAdminProducts']['responses'][200]['content']['application/json']`
- Generated query: `NonNullable<operations['getAdminProducts']['parameters']['query']>`
- Consumers: Admin products list, Mobile product catalog

`GET /api/admin/products` needs a staff session. `deleted=true` (soft-deleted products, newest first; the server then supports only `searchTerm` and paging) and `PUT /api/admin/products/{id}/slug` need the Admin role.

## Request projection

The frontend sends only parameters defined by the generated query type: `searchTerm`, `categorySlug`, `categoryId`, `inStock`, `isSale`, `isNew`, `priceFrom`, `priceTo`, `exportToSite`, `deleted`, `sort`, `page`, `pageSize`. `sort` values are string OpenAPI enums (`IdAsc`, `IdDesc`, `NameAsc`, `NameDesc`, `PriceAsc`, `PriceDesc`, `CategoryAsc`, `CategoryDesc`). Changing search/filter/sort resets `page` to `1`. `categoryId` filters the selected category and all descendants; the row returns `categoryName` from Ukrainian `shortNameUk`.

```http
GET /api/admin/products?searchTerm=кабель&inStock=true&sort=NameAsc&page=1&pageSize=20
Accept: application/json
```

## Consumer mappings

| Consumer | Transport boundary            | Domain projection                                               |
| -------- | ----------------------------- | --------------------------------------------------------------- |
| Admin    | `@admin/products/data-access` | runtime-validated `ProductsListPage` and `AdminProductListItem` |
| Mobile   | `@mobile/catalog/data-access` | `CatalogPage` and localized `CatalogProduct`                    |

Admin validates the unknown response before mapping. Mobile uses the generated response type as a compile-time contract and a mapper that normalizes optional/null image, stock, and localized name. The generated type is not exported from the data-access public API to feature or UI.

The Admin table displays only `nameUk`. The category column builds the path from parent to child using `categoryId` and the `getAdminCategories` directory; until the directory is loaded, it shows `categoryName` from the list. If the ID is missing from the directory and `categoryName` is empty, the UI shows the category ID instead of an invented name. This does not change the transport contract or server-side sorting.

Admin opens a product detail through `GET /api/admin/products/by-slug/{productSlug}` and validates the response with a runtime mapper. This operation returns both names, availability, sale, newness and publication flags, category, photo, and diagram. A link to a specific JPG is taken only from the `photo` field; the storage folder is available separately. The frontend snapshot and generated types were synchronized with backend commit `8fc8729` on 2026-10-19. The query mapper checks parameters against the generated type, and the runtime mapper validates the response before passing it to the UI.

Admin changes a product slug with `PUT /api/admin/products/{id}/slug` (`{ slug }` or `{ regenerate: true }`); the response names the new slug and the details page moves to it. The former slug keeps resolving on the public site.

Admin and SEO specialists choose «Показувати на сайті» with `PUT /api/admin/products/{id}/site-visibility` (`{ siteVisibility: 'asOneC' | 'shown' | 'hidden' }`, backend spec `catalog/014`); the answer names `exportToSite` (the result the site uses), `exportToSiteOneC` (what 1C sent) and `siteVisibility`. The detail read carries the same three fields, and a site model product row carries `siteVisibility`. A repeat changes nothing.

Admin downloads the products as an Excel file with `GET /api/admin/products/export` (backend spec `catalog/015`); `categoryIds` is repeated, each category brings its subcategories, and without it every product is exported. The contract describes the file as `FileContentResult`, so the client reads the body as a `Blob`. An unknown category answers 400 on `categoryIds`.

## Behavior and limitations

- Pagination is page-based; `pageSize` must be between 1 and 100.
- `price` and `categoryId` may be `null`; OpenAPI does not define currency or price unit.
- The contract has no filter-facets operation and does not define search-field semantics.
- Transport errors are normalized according to the [integration rules](../integration.md).
- A change to the path, query name, enum, or response field requires a new snapshot, regeneration, and compatibility review for both consumers.
