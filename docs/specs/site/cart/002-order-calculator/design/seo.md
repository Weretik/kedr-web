# Order calculator — SEO design

Applies the [SEO architecture](../../../../../architecture/site/platform/seo-architecture.md) and the [site SEO rules](../../../../../standards/site/seo-rules.md). New URL type: «Order calculator» (to be added to the policy table in TS-014).

## URL and index policy

| URL type           | Example                                        | Index                                   | Canonical | robots.txt | Sitemap | Links                                              |
| ------------------ | ---------------------------------------------- | --------------------------------------- | --------- | ---------- | ------- | -------------------------------------------------- |
| Order calculator   | `/uk/order-calculator`, `/ru/order-calculator` | yes, after the existing production gate | self      | allow      | yes     | category row, phone menu, footer, «Співпраця» page |
| Shared calculation | `/uk/order-calculator#items=12345x20`          | the fragment is not a URL for crawlers  | —         | —          | no      | shared by visitors only                            |

Reasons: the page answers real searches («калькулятор замовлення фурнітури», «замовити фурнітуру списком, оптом») and has stable server text; shared calculations live in the fragment, so no parameter URLs and no `noindex` variants exist.

## Metadata

| Field                                    | `uk`                                                                                                                                                  | `ru`                                                                                                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title (the layout adds « \| Class Kedr») | Калькулятор замовлення дверної фурнітури                                                                                                              | Калькулятор заказа дверной фурнитуры                                                                                                                |
| Description                              | Порахуйте замовлення фурнітури за списком: вставте артикули й кількість, побачите ціни й суму в гривнях і надішліть менеджеру. Опт і роздріб, Харків. | Посчитайте заказ фурнитуры по списку: вставьте артикулы и количество, увидите цены и сумму в гривнах и отправьте менеджеру. Опт и розница, Харьков. |
| H1                                       | Калькулятор замовлення                                                                                                                                | Калькулятор заказа                                                                                                                                  |

- Canonical self, alternates `uk-UA`, `ru-UA`, `x-default` → `uk`; Open Graph `website` with the site default image — all through `buildPageMetadata` from `@site/core/seo`.
- Admin «SEO сторінок» can later override the title and description; the page key is added only when that admin list is extended (not in this feature).
- Descriptions stay under 160 characters; titles under 60 with the brand.

## Structured data

| Page             | Types                                                                            | Builder                                                | Source fields                              |
| ---------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ |
| Order calculator | layout `Organization` + page `BreadcrumbList` (Головна → Калькулятор замовлення) | `cart/seo/json-ld/calculator` through `@site/core/seo` | localized labels and the configured origin |

No `Product`, `Offer` or `ItemList`: the page shows no fixed products in its HTML.

## Internationalization

Both locales have all texts; product names come in the page language from the API. The language switch keeps the calculation (from storage). No locale redirect by IP or `Accept-Language`.

## Sitemap

`ORDER_CALCULATOR_SITEMAP_PAGES` (both locales, no `lastmod` because the content is static) added to `apps/site/src/app/sitemap.ts`.

## Content and performance

- H1, intro, examples of list forms and the short "how it works" (find → paste → send) are in the server HTML; the interactive tool is a client island below them.
- LCP element: the H1 text. No images above the fold; product photos are small thumbnails through `next/image`, lazy.
- CLS: the skeleton has the same height as the empty sheet.
- No third-party assets.

## Open questions

None.
