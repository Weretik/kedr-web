# Order calculator

The cart drawer links to `/{locale}/order-calculator` in Ukrainian and Russian. The [specification](../../specs/site/cart/002-order-calculator/README.md) describes paste rules, independent drafts and checkout. Calculator state never merges with cart_v1.

## Data flow

```mermaid
flowchart LR
  Drawer --> Route
  Route --> CalculatorPage --> CalculatorController
  Route --> Metadata
  CalculatorController --> Editor
  Editor --> Search
  Search --> Lookup
  CalculatorController --> Worksheet
  Worksheet --> Storage["kedr_calc_v1 and URL fragment"]
  Worksheet --> Lookup["Bounded server functions"]
  Lookup --> Catalog["getProductListPage"]
  Lookup --> Product["getSiteModel"]
  CalculatorController --> Submission
  Submission --> Action["submitQuickOrder"]
  Action --> Orders["createQuickOrder / POST /api/orders"]
```

The server renders the heading and catalog link. Client hooks own selection, preview, contact validation and submit locking. Public locale-specific model reads use existing cache tags and server-only transport. A model starting price never enters an order. Resolve the concrete SKU and selection, use its retail price and stock, and recheck before checkout. A full reload resolves saved pairs again. Contacts and retry identity are held in memory. A confirmed receipt clears the calculator only.

## Code structure

```text
apps/site/src/app/[locale]/order-calculator/page.tsx   route and metadata
libs/site/
  cart/
    model/src/lib/calculator/       grammar, codec, arithmetic and review
    feature/src/lib/calculator/
      lookup/                       validated server actions and client batch sequence
      editor/                       search lifecycle and editor composition
      runtime/                      frame, controller, storage, submission and worksheet
    ui/src/lib/
      calculator/
        editor/                     search, review, rows, summary and share/print tools
        order/                      existing contact fields and confirmation states
        styles/                     scoped worksheet, summary, rows and print modules
      i18n/calculator-copy.ts        localized labels
      cart/drawer/cart-drawer.tsx    entry
    seo/src/lib/calculator-metadata.ts  private title and robots
  core/
    seo/src/lib/crawling/robots-file.ts   private paths
    shell/src/lib/controls/locale-switch.tsx  private locale links
```

## Tests

Run from the repository root with `node_modules/.bin/vitest run --config libs/site/<area>/vite.config.mts <filters>`.

| Project           | Area         | Filters                                               |
| ----------------- | ------------ | ----------------------------------------------------- |
| site-cart-model   | cart/model   | calculator                                            |
| site-cart-feature | cart/feature | calculator order-attempt.spec submit-quick-order.spec |
| site-cart-ui      | cart/ui      | calculator cart-drawer.spec                           |
| site-cart-seo     | cart/seo     | calculator                                            |
| site-core-seo     | core/seo     | crawling.spec                                         |
| site-core-shell   | core/shell   | locale-switch cart-slots                              |

The app route has typecheck and lint. Tests use controlled boundaries for catalog and ordering. See [verification](../../specs/site/cart/002-order-calculator/tasks/TS-08.md).
