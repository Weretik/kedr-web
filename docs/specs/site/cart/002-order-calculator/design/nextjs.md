# Order calculator — Next.js design

## Place in the architecture

```mermaid
flowchart LR
  Route["app/[locale]/order-calculator/page.tsx"] --> Page["cart/feature: OrderCalculatorPage (server)"]
  Route --> Seo["cart/seo: calculator metadata"]
  Page --> Island["cart/feature: OrderCalculatorController (client island)"]
  Island --> Store["calculator store + persistence (browser)"]
  Store --> Model["cart/model: calculator lines, paste, share"]
  Island --> UI["cart/ui: calculator blocks"]
  Island -- "Server Function" --> Lookup["searchCalculatorProducts / resolveCalculatorCodes"]
  Lookup --> Loaders["cart/data-access: cached loaders"]
  Loaders --> Api["shared/api-client: siteApiGet → getPublicProducts"]
  Island -- "Server Function" --> Submit["existing submitQuickOrder"]
  Submit --> Order["cart/data-access: createQuickOrder → POST /api/orders"]
  Store -. "status policy" .-> ProductModel["product/model: getProductPurchaseMode"]
```

The route only composes. The locale layout already wraps every page in `CartRuntime` and the site shell; the calculator does not use the cart provider.

## Routes and rendering

| Route                        | Route type                                     | Indexed                        | Rendering                                                          | Freshness                                                                                                              | `generateStaticParams`            | Status codes                     |
| ---------------------------- | ---------------------------------------------- | ------------------------------ | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------- |
| `/{locale}/order-calculator` | tool page (content-like frame + client island) | yes, after the production gate | static prerender for `uk`, `ru`; the island renders in the browser | page frame: build time; product facts: Server Function reads, `cacheLife('hours')`, tags `catalog`, `catalog:products` | `uk`, `ru` from the locale layout | 200; unknown locale 404 as today |

The page reads no `searchParams`, `cookies()` or `headers()`, so it stays static. The shared calculation is in the URL fragment and never reaches the server.

## Server and client boundary

- Server: `OrderCalculatorPage` renders H1, intro, the "how to paste" examples, the breadcrumb JSON-LD and the static skeleton of the tool.
- Client island (`'use client'`): the controller with search, paste, sheet, summary and send. It receives copy and locale as props, calls Server Functions passed down from the server page, and never imports data-access or the API client.
- Server Functions (`'use server'`, in `cart/feature/src/lib/calculator/actions/`): validate the input, then call data-access. `submitQuickOrder` is reused as is.
- No personal data is rendered on the server or cached.

## Data and API

- `getPublicProducts` through cached loaders (exact code and term). See the [API contract](../contracts/api-contract.md).
- `createQuickOrder` through the existing `submitQuickOrder` → `createQuickOrder` path, with the attempt key.

## UI and states

| State                                 | Server HTML                                | Client                                 |
| ------------------------------------- | ------------------------------------------ | -------------------------------------- |
| Before hydration                      | H1, intro, examples, skeleton of the sheet | —                                      |
| Restoring                             | —                                          | skeleton rows and «Оновлюємо ціни…»    |
| Empty                                 | —                                          | empty sheet with the hint and examples |
| Filled                                | —                                          | lines, totals, actions                 |
| Paste in progress                     | —                                          | progress «Розпізнано 40 з 100»         |
| Sending / success / error / uncertain | —                                          | see [visual design](visual.md#states)  |

## Verification

- `npx nx run site:build` shows `/[locale]/order-calculator` as prerendered (●/○), not dynamic.
- `curl` against `next start`: 200, title, description, canonical, `hreflang`, robots, JSON-LD — recorded in `verification/seo-verification.md` in stage 2.
- Bundle: the island loads only on this route.
