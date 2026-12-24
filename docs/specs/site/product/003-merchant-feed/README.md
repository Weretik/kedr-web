# Site product 003: Google Merchant Center feed

**Status:** implemented 2026-12-02. **App:** Site (Next.js). **Feature card:** [Site product details](../../../../features/site/product.md). **Backend:** KedrStore spec catalog/013 (`GET /api/catalog/{lang}/merchant-feed`).

## Goal

The owner wants Kedr's products shown for free on the Google «Shopping» tab (2026-12-02; no paid ads). Google Merchant Center reads a product feed from the site once a day. Google also asked for a `description` in the product markup.

**Out of scope:** paid ads, the Merchant Center account (an owner instruction), shipping and returns (set in Merchant Center), the brand in the page markup (the product page API has no manufacturer yet).

## Rules

- R-01 **Address.** `GET /feeds/google-merchant.xml` ([route](../../../../../apps/site/src/app/feeds/google-merchant.xml/route.ts)), RSS 2.0 with the `g:` namespace, Ukrainian texts and prices.
- R-02 **Items.** The backend selects the products (on-site, retail price above zero, photo, not in a category closed from search). The site skips an item it cannot make valid (no name, safe address, product-CDN photo or price) instead of dropping the feed.
- R-03 **Fields.** `id` = 1C code; `title` (≤150 characters); `description`; `link` = `/uk/product/{model}?{axis}={value}`, the page that shows the product without a redirect; `image_link`; `availability` `in_stock`/`out_of_stock`; `price` `250.00 UAH`; `condition` `new`; `brand` = 1C «Производитель» when it has one; `identifier_exists` `no` (no barcodes in 1C); `item_group_id` = the model group code (spec 002 D-12) for a model of several products; `product_type` = the category path joined with `>`.
- R-04 **Description.** The model text the admin wrote (search, short, then full description) on one line, ≤5000 characters. Without a text, a temporary one from the name, category and code (owner 2026-12-02: texts are written over time, such products still go into the feed) — [fallback-description.ts](../../../../../libs/site/product/seo/src/lib/metadata/fallback-description.ts). The same fallback fills `description` of `Product` and `ProductGroup` JSON-LD, which before carried no description without a written text.
- R-05 **Cache and failure.** The read is cached for hours with the `catalog` tag (a catalog refresh renews it); an API failure is not cached and the feed answers 503 with `Retry-After: 3600`, so Google keeps the previous items.

## File-role map

| Role                 | File                                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Entity               | `product/model/src/lib/entities/merchant-feed.ts`                                                                        |
| Read and mapping     | `product/data-access/src/lib/merchant/` (loader, mapper)                                                                 |
| Fallback description | `product/seo/src/lib/metadata/fallback-description.ts`, used by `json-ld/product-json-ld.ts`, `product-group-json-ld.ts` |
| XML and response     | `product/feature/src/lib/merchant-feed/` (`merchant-feed-xml.ts`, `merchant-feed-response.ts`)                           |
| Route                | `apps/site/src/app/feeds/google-merchant.xml/route.ts`                                                                   |

## Evidence

Vitest: `site-product-seo` (fallback, JSON-LD description), `site-product-data-access` (mapper, loader), `site-product-feature` (XML fields, escaping, links, 503). Typecheck and lint of the changed projects and `site`; `architecture:structure` and `architecture:boundaries` pass.

## Final audit (2026-12-02, frontend-code-audit, scope: this change)

Client targets from the backend quality targets: public pages at Core Web Vitals «good» (not measured yet), API reads P95 328 ms against 1 s. The feed is a server route read by Google once a day from an hours-long cache, and the page change only adds a text to the JSON-LD, so no target moves.

| ID    | Severity | Finding                                                                                              | Status                                                                          |
| ----- | -------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| AF-01 | Medium   | A control character in a 1C name would make the whole XML invalid, and Google would reject the feed. | Fixed: `merchant-feed-xml.ts` drops characters XML 1.0 forbids; spec covers it. |

Checked without findings: thin route (one call), server-only read and response, the server/client boundary (no client code), boundaries `feature → data-access/model/seo` (`architecture:boundaries`), folder shape and sizes (`architecture:structure`, largest file 84 lines), specs for every role (mapper, loader, XML, response, fallback), feature card and catalog updated, no mutation (no repeated-submit risk), no new ADR (no new app, framework, hosting, state or transport).
