# 002 — «Показувати на сайті» by hand

- **Client:** React Admin (`apps/admin`)
- **Domain:** products (`libs/admin/products`), with a mark on the site model page (`libs/admin/site-models`)
- **Backend:** KedrStore spec `catalog/014-manual-site-visibility` (contract source of truth)
- **Status:** Accepted by the owner 2026-12-14 («да делай» in the project thread «Добавить ручной показ товара на сайте»)
- **Source:** owner request of 2026-12-14: products have the 1C mark «выгружать на сайт»; the admin needs its own mark that wins over 1C, follows 1C by default, and is respected by site models too

## Goal and scope

Given a product that 1C does not export, when an Admin or Seo user opens the product, presses «Редагувати» and chooses «Так» in «Показувати на сайті», then the product is on the site and in its model, and the page shows «Так (вручну) · в 1С: Ні»; «Як в 1С» brings the 1C value back.

**Out of scope:** changing many products at once, the product list (its «На сайті» filter already uses the result), the public site and the mobile app (the backend already sends them the result).

## Rules

- **R-001.** The product page (read-only) shows a field «На сайті» with the result and its source: «Так, як в 1С» / «Ні, як в 1С» when following 1C; «Так (вручну) · в 1С: Ні» or «Ні (вручну) · в 1С: Так» for a manual choice (the 1C value is always named then, even when equal).
- **R-002.** The edit panel («Редагувати», right side) has a section «Показувати на сайті» with three options: «Як в 1С» (with the 1C value in brackets), «Так», «Ні». It is shown only to the roles that pass `CanManageSiteCatalog` (Admin, Seo; the same flag as the address edit). Choosing an option saves it at once (`PUT /api/admin/products/{id}/site-visibility`); the options are locked while a request runs.
- **R-003.** After a save the product details, the product lists and the site models refetch; a short line under the options says «Збережено». A failed save shows «Не вдалося зберегти. Спробуйте ще раз.» and keeps the previous option. Under the options a hint says «Ваш вибір важливіший за 1С, обмін з 1С його не змінює.»
- **R-004.** Site model product rows mark a manual choice: «· на сайті вручну» for `shown`, «· прибрано з сайту вручну» for `hidden`; a product that follows 1C keeps «· не на сайті» when it is off.
- **R-005.** Repeats: the request sets a state (a repeat changes nothing on the server); the options are locked while pending; no request key ([idempotency rules](../../../../standards/shared/idempotency-rules.md)).

## Scenarios

| ID         | Scenario                                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------------------------- |
| **SC-001** | A product following 1C shows «Так, як в 1С»; a product set to «Ні» while 1C says yes shows «Ні (вручну) · в 1С: Так». |
| **SC-002** | The panel shows the three options with the current one chosen; choosing «Так» sends `shown` and shows «Збережено».    |
| **SC-003** | A failed save shows the error and keeps the previous option.                                                          |
| **SC-004** | A Manager does not see the section.                                                                                   |
| **SC-005** | A model product with `hidden` shows «прибрано з сайту вручну», with `shown` «на сайті вручну».                        |

## File-role map

| Role        | File                                                                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contract    | `docs/contracts/openapi/openapi.json`, `libs/shared/api-contracts/src/generated/kedr-api.ts` (synced)                                                                        |
| Model       | `libs/admin/products/model/src/entities/product-site-visibility.ts` (+ spec): values, labels, the read-only text; `ProductDetails` gets `exportToSiteOneC`, `siteVisibility` |
| Data access | `admin-product.schemas.ts` (fields, response schema), `product-read.mapper.ts` (response mapper), `admin-products.api.ts` (`setProductSiteVisibility` mutation)              |
| UI          | `product-information-card.tsx` (field «На сайті»)                                                                                                                            |
| Feature     | `components/product-site-visibility-section.tsx` (+ spec), `product-edit-panel.tsx` (section for `canEditSlug`)                                                              |
| Site models | `site-model.ts` (`siteVisibility`, `siteVisibilityNote`, + spec), `site-models.schemas.ts`, `site-model-product-row.tsx`                                                     |
