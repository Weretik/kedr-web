# Site: order calculator

**Status:** implemented 2026-12-12 on branch `feat/order-calculator-opus` (stage 2 of [spec 002](../../specs/site/cart/002-order-calculator/README.md)); unit, component and SSR tests pass; E2E written, not run locally; not deployed.

**Route:** `/{locale}/order-calculator`, locales `uk` and `ru`, statically prerendered and indexed. [The route](../../../apps/site/src/app/[locale]/order-calculator/page.tsx) exports `buildOrderCalculatorMetadata` and renders `OrderCalculatorPage`. Links: category row next to «Співпраця», phone menu, footer catalog column and the «Співпраця» page.

## Behavior and owners

- A visitor builds a list of products by 1C code (`Артикул`) or name: the search combobox, or a pasted list from Excel, Viber or email (one line per product, code or name and quantity in common forms). Prices are the site's retail prices; the sum counts only orderable lines (in stock and with a price, by the product domain's purchase policy). Unavailable lines stay greyed with the reason and are not sent (owner default 4).
- The [model](../../../libs/site/cart/model/src/lib/calculator) owns lines (merge by code, 1…1000 per line, never clipped; up to 100 lines), totals in kopiyky, line status, paste parsing and outcomes, the `#items=<code>x<qty>` share fragment, the `kedr_order_calculator_v1` storage codec and the quick-order command. Validators of the Server Function input live in `validators/`.
- [Data access](../../../libs/site/cart/data-access/src/lib/loaders/calculator-products.ts) reads only `getPublicProducts`: the exact code is found among substring matches with `sort=IdAsc`, `pageSize=100`; a full page without the code throws instead of guessing (BF-001). Reads are `'use cache'` for hours under the `catalog` tags; a failed read throws and is never cached. Lookups run at most four at a time (no batch API, BF-002).
- [Server Functions](../../../libs/site/cart/feature/src/lib/calculator/actions) `searchCalculatorProducts` and `lookupCalculatorProducts` validate unknown input before any read; sending reuses the existing `submitQuickOrder`.
- The [calculator store](../../../libs/site/cart/feature/src/lib/calculator/state/calculator-store.ts) keeps lines, lookups, undo (one removed line or a clear) and saving; the server snapshot is neutral and the browser restores after hydration. A shared link wins once, is saved, and «Повернути мій розрахунок» brings back the own calculation; the fragment is removed with `replaceState`. Blocked storage switches to memory with a note. The cart `cart_v1` is never read or written.
- The [order state](../../../libs/site/cart/feature/src/lib/calculator/state/calculator-order.ts) sends orderable lines through the quick order with one `Idempotency-Key` per attempt (reused only after an unknown outcome), a pending lock and locked lines; a created order shows a receipt and clears the saved calculation (owner default 2).
- The UI is the concept «Накладна»: a ruled sheet with search and paste, and a tape with totals and the form; tokens are scoped to `[data-calculator]` in a [CSS module](../../../libs/site/cart/ui/src/lib/calculator/frame/calculator-theme.module.css) for light, dark and print (`global.css` unchanged). Below 1024 px a bottom bar keeps the total and opens the tape as a bottom sheet; below 640 px lines become two-row cards. Print is the browser print of the sheet with a paper-only header and the note that it is not an invoice.

```mermaid
flowchart LR
  Route["order-calculator route"] --> Page["OrderCalculatorPage (server)"]
  Page --> Intro["CalculatorIntro: H1, how-to"]
  Page --> Crumbs["BreadcrumbList JSON-LD"]
  Page -- "Server Functions as props" --> Island["OrderCalculatorController (client)"]
  Island --> Runtime["useCalculatorRuntime"]
  Runtime --> Store["calculator store"]
  Runtime --> Order["calculator order"]
  Store --> Persist["persistence: kedr_order_calculator_v1, #items="]
  Store --> Model["cart model: calculator"]
  Order --> Attempt["order attempt key"]
  Island --> View["CalculatorView (ui)"]
  Island --> Search["searchCalculatorProducts"]
  Island --> Lookup["lookupCalculatorProducts"]
  Order --> Submit["submitQuickOrder"]
  Search --> Data["cart data-access loaders"]
  Lookup --> Data
  Data --> Api["GET /api/catalog/{lang}/products"]
  Submit --> Orders["POST /api/orders"]
  Runtime --> Policy["product model: purchase policy"]
```

## Code structure

```text
apps/site/src/app/[locale]/order-calculator/page.tsx
libs/site/cart/
├── model/src/lib/calculator/
│   ├── lines/        # types, reducer, totals, line status, line builder
│   ├── paste/        # tokens, parser, outcomes, additions
│   ├── share/        # share link, storage codec, quick-order command
│   └── validators/   # Server Function input
├── data-access/src/lib/
│   ├── cache-tags.ts
│   ├── contracts/product-contracts.ts
│   ├── mappers/calculator-product.mapper.ts
│   └── loaders/      # calculator-products (cached reads), lookup-products (limit 4)
├── seo/src/lib/
│   ├── metadata/calculator/calculator-metadata.ts
│   └── json-ld/calculator-breadcrumbs.ts
├── ui/src/lib/calculator/
│   ├── frame/        # root + tokens CSS, intro, toolbar, notices, print header
│   ├── add/          # search combobox, suggestions, paste panel and results
│   ├── sheet/        # sheet table, row, quantity, status note, empty, skeleton
│   ├── summary/      # tape, bottom bar, send result, receipt
│   └── view/         # view composition and props
│   (i18n/calculator-copy.ts; checkout/summary/order-legal-note.tsx is shared with checkout)
└── feature/src/lib/calculator/
    ├── actions/      # search and lookup Server Functions
    ├── state/        # calculator store, order, persistence
    ├── controllers/  # island, runtime, search, paste, tools hooks
    ├── platform/     # share sheet / clipboard, print
    └── page/         # server page, sitemap entries
apps/stack-e2e/src/site/order-calculator.spec.ts
```

## Tests

| Nx project              | Main checks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Focused command                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `site-cart-model`       | [reducer](../../../libs/site/cart/model/src/lib/calculator/lines/calculator-reducer.spec.ts), [paste parser](../../../libs/site/cart/model/src/lib/calculator/paste/paste-parser.spec.ts), [share link](../../../libs/site/cart/model/src/lib/calculator/share/share-link.spec.ts) and the other `calculator/**` specs                                                                                                                                                                                                                                                                                              | `npx nx run site-cart-model:vite:test -- --run`       |
| `site-cart-data-access` | [cached reads](../../../libs/site/cart/data-access/src/lib/loaders/calculator-products.spec.ts), [lookup limit](../../../libs/site/cart/data-access/src/lib/loaders/lookup-products.spec.ts), [mapper](../../../libs/site/cart/data-access/src/lib/mappers/calculator-product.mapper.spec.ts)                                                                                                                                                                                                                                                                                                                       | `npx nx run site-cart-data-access:vite:test -- --run` |
| `site-cart-seo`         | [metadata](../../../libs/site/cart/seo/src/lib/metadata/calculator/calculator-metadata.spec.ts), [breadcrumbs](../../../libs/site/cart/seo/src/lib/json-ld/calculator-breadcrumbs.spec.ts)                                                                                                                                                                                                                                                                                                                                                                                                                          | `npx nx run site-cart-seo:vite:test -- --run`         |
| `site-cart-ui`          | [sheet](../../../libs/site/cart/ui/src/lib/calculator/sheet/calculator-sheet.spec.tsx), [search](../../../libs/site/cart/ui/src/lib/calculator/add/calculator-search.spec.tsx), [paste](../../../libs/site/cart/ui/src/lib/calculator/add/paste-panel.spec.tsx), [tape](../../../libs/site/cart/ui/src/lib/calculator/summary/calculator-tape.spec.tsx), [notices](../../../libs/site/cart/ui/src/lib/calculator/frame/calculator-notices.spec.tsx)                                                                                                                                                                 | `npx nx run site-cart-ui:vite:test -- --run`          |
| `site-cart-feature`     | [store](../../../libs/site/cart/feature/src/lib/calculator/state/calculator-store.spec.ts), [order](../../../libs/site/cart/feature/src/lib/calculator/state/calculator-order.spec.ts), [persistence](../../../libs/site/cart/feature/src/lib/calculator/state/calculator-persistence.spec.ts), [actions](../../../libs/site/cart/feature/src/lib/calculator/actions/calculator-actions.spec.ts), [island](../../../libs/site/cart/feature/src/lib/calculator/controllers/order-calculator-controller.spec.tsx), [page SSR](../../../libs/site/cart/feature/src/lib/calculator/page/order-calculator-page.spec.tsx) | `npx nx run site-cart-feature:vite:test -- --run`     |
| `stack-e2e`             | [paste → send, shared link](../../../apps/stack-e2e/src/site/order-calculator.spec.ts) (needs the full stack; CI)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | CI only                                               |

Requirements, decisions, evidence and the audit: [spec 002](../../specs/site/cart/002-order-calculator/README.md).
