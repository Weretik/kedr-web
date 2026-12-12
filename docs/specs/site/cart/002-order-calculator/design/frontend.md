# Order calculator — frontend design

## Clients and boundaries

- Client: the public Next.js site `apps/site` only. Admin and Mobile are not touched.
- Domain: **cart**. The calculator is a second way to build the same quick order: it uses the cart quantity rule, contact validation, quick-order command, idempotency attempt and Server Function. Putting it in the cart domain keeps every import inside one domain.
- Rejected: a new domain `libs/site/order-calculator/*`. It would need new cross-domain flows `order-calculator/feature → cart/{model,data-access,feature}` for the order rules and the send action, which the [boundary rules](../../../../../architecture/site/structure/modules.md#dependency-rules) allow only as listed exceptions, and it would duplicate the order outcome mapping.
- Entry links are added in `core/shell` (category row, phone menu, footer) and `content` (wholesale page) as plain paths; core and content do not import cart.

## Architecture baseline

Checked on `main` at `de28fce` (2026-12-12) against `libs/site/cart/*/project.json`, `tools/architecture/project-boundary-rules.mjs`, `libs/site/cart/*/src/index.ts` and the cart feature card.

| Area                      | Actual evidence                                                                                                                                  | Rule                                                                                                                                                                       | Target                                                                                                               | Finding                                        |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Projects and dependencies | `site-cart-{model,data-access,ui,seo,feature}` tagged `scope:site`, `domain:cart`, `type:*`; flow `site-cart-feature->site-product-model` listed | [site modules](../../../../../architecture/site/structure/modules.md)                                                                                                      | no new project; the existing flow also covers the product purchase policy (`getProductPurchaseMode`) for line status | — (update the flow note in modules.md, TS-014) |
| Layers and owners         | model pure; data-access server-only; ui props/callbacks only; feature owns state, storage and Server Functions                                   | [code organization](../../../../../standards/shared/code-organization.md#public-site-libraries-nextjs)                                                                     | same split for calculator code                                                                                       | —                                              |
| Public API                | `@site/cart/{model,data-access,ui,seo,feature}` `src/index.ts`                                                                                   | import only through `index.ts`                                                                                                                                             | new exports: `OrderCalculatorPage`, `buildOrderCalculatorMetadata`, `ORDER_CALCULATOR_SITEMAP_PAGES`                 | —                                              |
| Data and tests            | `siteApiGet` (catalog GET), `siteApiCreateQuickOrder`; Vitest `vite:test` per project                                                            | [rendering and caching](../../../../../architecture/site/platform/rendering-and-caching.md#data-access), [testing rules](../../../../../standards/shared/testing-rules.md) | reads cached in data-access `loaders/`; Server Functions in feature                                                  | —                                              |
| SEO library layout        | `libs/site/cart/seo/src/lib/checkout-metadata.ts` directly in `src/lib` (one page)                                                               | a library serving several pages uses `metadata/<page>/`                                                                                                                    | move checkout metadata to `metadata/checkout/`, add `metadata/calculator/`                                           | EN-001 does the move                           |

No open architecture findings block the work.

## Responsibility audit of existing code

| File or module                                                                                                 | Current role                                 | Decision                                                    | Target |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------- | ------ |
| `libs/site/cart/model/src/lib/cart/quantity.ts`                                                                | quantity 1…1000                              | keep, reuse                                                 | —      |
| `libs/site/cart/model/src/lib/checkout/*`                                                                      | contacts validation, command build and parse | keep, reuse for sending                                     | —      |
| `libs/site/cart/feature/src/lib/actions/submit-quick-order.ts`                                                 | Server Function for the quick order          | keep, reuse unchanged                                       | —      |
| `libs/site/cart/feature/src/lib/state/order-attempt.ts`                                                        | attempt key rules                            | keep, reuse                                                 | —      |
| `libs/site/cart/feature/src/lib/state/cart-client-store.ts`                                                    | cart document owner                          | keep; the calculator has its own store and never touches it | —      |
| `libs/site/cart/seo/src/lib/checkout-metadata.ts`                                                              | checkout metadata                            | move unchanged to `metadata/checkout/`                      | EN-001 |
| `libs/site/core/shell/src/lib/navigation/site-navigation.ts`                                                   | shell paths                                  | add `orderCalculator` path                                  | TS-012 |
| `libs/site/core/shell/src/lib/header/bars/category-bar.tsx`, `menus/mobile-menu.tsx`, `footer/site-footer.tsx` | shell links                                  | add one link each, same style as «Співпраця»                | TS-012 |

## Planned file map

All paths are new unless marked existing. Each folder stays within six production files; spec files sit next to their production files and are written first.

| Path                                                                                                         | State    | One responsibility                                                                                                                          | Task   |
| ------------------------------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `apps/site/src/app/[locale]/order-calculator/page.tsx`                                                       | exists   | thin route: metadata export and `OrderCalculatorPage`                                                                                       | TS-011 |
| `apps/site/src/app/sitemap.ts`                                                                               | existing | add `ORDER_CALCULATOR_SITEMAP_PAGES`                                                                                                        | TS-011 |
| `libs/site/cart/model/src/lib/calculator/lines/calculator-types.ts`                                          | exists   | entry, product, line, status, totals types                                                                                                  | TS-001 |
| `libs/site/cart/model/src/lib/calculator/lines/calculator-reducer.ts`                                        | exists   | add/merge, change, remove, undo, replace, 100-line limit                                                                                    | TS-001 |
| `libs/site/cart/model/src/lib/calculator/lines/calculator-totals.ts`                                         | exists   | positions, units, total, blocked count                                                                                                      | TS-001 |
| `libs/site/cart/model/src/lib/calculator/lines/line-status.ts`                                               | exists   | product facts → status (with the product purchase mode passed in)                                                                           | TS-001 |
| `libs/site/cart/model/src/lib/calculator/paste/paste-tokens.ts`                                              | exists   | clean one line: numbering, words, separators, numbers                                                                                       | TS-002 |
| `libs/site/cart/model/src/lib/calculator/paste/paste-parser.ts`                                              | exists   | lines → `PasteLine[]` with the 100-line cap                                                                                                 | TS-002 |
| `libs/site/cart/model/src/lib/calculator/paste/paste-outcomes.ts`                                            | exists   | parsed lines + lookups → one outcome per line, merging                                                                                      | TS-002 |
| `libs/site/cart/model/src/lib/calculator/share/share-link.ts`                                                | exists   | encode/decode `#items=` fragment                                                                                                            | TS-003 |
| `libs/site/cart/model/src/lib/calculator/share/calculator-storage-codec.ts`                                  | exists   | encode/decode `kedr_order_calculator_v1`                                                                                                    | TS-003 |
| `libs/site/cart/model/src/lib/calculator/share/calculator-command.ts`                                        | exists   | orderable lines + contacts → existing `CheckoutCommand`                                                                                     | TS-003 |
| `libs/site/cart/data-access/src/lib/contracts/product-contracts.ts`                                          | exists   | private alias and mapper of `ProductListRowDto` → `CalculatorProduct`                                                                       | TS-004 |
| `libs/site/cart/data-access/src/lib/loaders/calculator-products.ts`                                          | exists   | cached term search and exact-code lookup (`'use cache'`, tags)                                                                              | TS-004 |
| `libs/site/cart/data-access/src/lib/loaders/resolve-codes.ts`                                                | exists   | distinct codes, concurrency 4, per-code outcome                                                                                             | TS-004 |
| `libs/site/cart/ui/src/lib/calculator/frame/`                                                                | exists   | page heading with back link, how-to, toolbar (share, print, clear), scoped theme CSS module and print CSS                                   | TS-005 |
| `libs/site/cart/ui/src/lib/calculator/add/`                                                                  | exists   | search box, suggestion list, paste panel, paste result groups                                                                               | TS-006 |
| `libs/site/cart/ui/src/lib/calculator/sheet/`                                                                | exists   | lines table, row, quantity field, status chip, empty state, notices                                                                         | TS-007 |
| `libs/site/cart/ui/src/lib/calculator/summary/`                                                              | exists   | totals panel, phone bottom bar, contacts form, send result (success, error, uncertain)                                                      | TS-008 |
| `libs/site/cart/ui/src/lib/i18n/calculator-copy.ts`                                                          | exists   | UK/RU texts of the calculator                                                                                                               | TS-005 |
| `libs/site/cart/seo/src/lib/metadata/checkout/checkout-metadata.ts`                                          | moved    | existing checkout metadata                                                                                                                  | EN-001 |
| `libs/site/cart/seo/src/lib/metadata/calculator/calculator-metadata.ts`                                      | exists   | title, description, canonical, alternates                                                                                                   | TS-009 |
| `libs/site/cart/seo/src/lib/json-ld/calculator/calculator-breadcrumbs.ts`                                    | exists   | `BreadcrumbList` Home → Калькулятор                                                                                                         | TS-009 |
| `libs/site/cart/feature/src/lib/calculator/page/order-calculator-page.tsx`                                   | exists   | server page: heading, how-to, client island, breadcrumbs JSON-LD                                                                            | TS-011 |
| `libs/site/cart/feature/src/lib/calculator/page/order-calculator-sitemap.ts`                                 | exists   | sitemap descriptors for both locales                                                                                                        | TS-011 |
| `libs/site/cart/feature/src/lib/calculator/state/calculator-store.ts`                                        | exists   | browser store of lines, lookups and send state (`useSyncExternalStore`)                                                                     | TS-010 |
| `libs/site/cart/feature/src/lib/calculator/state/calculator-persistence.ts`                                  | exists   | localStorage adapter, URL fragment read and clean-up                                                                                        | TS-010 |
| `libs/site/cart/feature/src/lib/calculator/actions/`                                                         | exists   | Server Functions `searchCalculatorProducts`, `resolveCalculatorCodes` (input validated)                                                     | TS-004 |
| `libs/site/cart/feature/src/lib/calculator/controllers/`                                                     | exists   | `use-calculator-sheet` (lines and totals), `use-calculator-paste`, `use-calculator-send`, `order-calculator-controller.tsx` (client island) | TS-011 |
| `libs/site/cart/feature/src/lib/calculator/platform/`                                                        | exists   | share sheet / clipboard and print adapters                                                                                                  | TS-011 |
| `libs/site/core/shell/src/lib/navigation/site-navigation.ts` + dictionary, category bar, mobile menu, footer | existing | entry links                                                                                                                                 | TS-012 |
| `libs/site/content/ui/src/lib/wholesale/…`                                                                   | existing | call to action «Маєте список? Порахуйте замовлення»                                                                                         | TS-012 |
| `apps/stack-e2e/src/site/order-calculator.spec.ts`                                                           | exists   | E2E: paste → send → confirmation                                                                                                            | TS-013 |

## State and data loading

- The server page renders only static content (H1, how-to, examples). The calculation lives in a client island that reads storage and the URL fragment after hydration; until then a neutral skeleton is shown (no false empty state).
- One browser store per page (`useSyncExternalStore`, the same pattern as the cart store) holds entries, resolved products, paste result and send state. Pure transitions are in the model reducer.
- Product facts come from Server Functions that call cached data-access loaders. Client components never import data-access or the API client.
- Contacts are local component state of the form; they never enter the store snapshot that is persisted.

## Navigation and deep links

- Route `/{locale}/order-calculator`; shared state in `#items=` (fragment, not sent to the server). After applying a fragment the page replaces the URL with the bare path (`history.replaceState`) so a reload uses storage.
- «До каталогу» → `/{locale}/catalog`; product names link to the product page (opens in the same tab, the calculation is saved).
- Language switch keeps the fragment-free URL; entries come from storage and names reload in the new language.

## Visual system and responsiveness

The new look is described in [visual design](visual.md). Tokens are CSS custom properties declared on the calculator root (`[data-calculator]`) for light and `.dark [data-calculator]` for dark, in a CSS module of `ui/calculator/frame`; nothing is added to `apps/site/src/app/global.css`. Layout: one column below 1024 px with a bottom bar; two columns (sheet + sticky summary 360 px) from 1024 px. Print styles live in the same module under `@media print`.

## Platform adapters

| Capability | Adapter                                             | Fallback                                                 |
| ---------- | --------------------------------------------------- | -------------------------------------------------------- |
| Share      | `navigator.share({ url })` where supported (phones) | `navigator.clipboard.writeText`, then a selectable field |
| Print      | `window.print()`                                    | — (the browser always has it)                            |
| Storage    | `localStorage`                                      | in-memory with the SC-013 note                           |

## API integration

See the [API contract](../contracts/api-contract.md). Server Functions validate input (codes array ≤ 100 positive integers, term 2…100 characters, locale `uk`/`ru`) before calling data-access.

## Test design

| Level               | What                                                                                                                                   | Project                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Unit                | paste grammar (every example), outcomes and merging, reducer limits, totals, status, share link and storage codecs, command building   | `site-cart-model`                    |
| Unit                | DTO mapping, exact-code choice, concurrency 4, distinct codes, failed read not cached                                                  | `site-cart-data-access`              |
| Component           | empty, long list, paste problems, unavailable lines, sending lock, success, validation, uncertain, phone bar; UK/RU labels; a11y names | `site-cart-ui`                       |
| Integration (JSDOM) | store + persistence + fragment, restore with price change, storage blocked, undo, submit outcomes with attempt key reuse               | `site-cart-feature`                  |
| Unit                | metadata, alternates, breadcrumbs, sitemap entries                                                                                     | `site-cart-seo`, `site-cart-feature` |
| Unit                | entry links in shell and wholesale                                                                                                     | `site-core-shell`, `site-content-ui` |
| E2E                 | paste → recognise → send → confirmation against the seeded API                                                                         | `stack-e2e` (CI)                     |

## Responsibilities in scope

The calculator owns its lines, its storage key, its share link and its page. It does not own the cart, the order contract, contact rules or the product purchase policy; it reuses them.

## Allowed tools and forbidden shortcuts

- Allowed: existing shadcn/ui primitives in `libs/site/shared/ui` (Button, Sheet, Input), lucide icons, CSS modules, `next/image`.
- Not allowed: client fetch to the API; a new state library; generic `utils/`, `helpers/`, `common/` folders; changes to `global.css` tokens; changes to the cart store or `cart_v1`.

## Chosen approach and significant tools

| Decision                          | Version or configuration                    | Reason and alternatives                                                                                                                                                     | Owner and paths            | Rule                                                                                        | Check                                                                    |
| --------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Cart domain, no new project       | existing Nx projects                        | reuse of order rules without new cross-domain flows; new domain rejected (see above)                                                                                        | `libs/site/cart/*`         | [modules](../../../../../architecture/site/structure/modules.md)                            | `npm run architecture:boundaries`                                        |
| Share state in the URL fragment   | `#items=` v1                                | static page, no duplicate URLs, no codes in server logs; query string rejected (dynamic rendering + `noindex` variants); server-saved calculations rejected (needs backend) | `model/calculator/share`   | [SEO rules](../../../../../standards/site/seo-rules.md)                                     | codec tests                                                              |
| Store with `useSyncExternalStore` | React 19 (from `package.json`)              | same as the cart store; no new library                                                                                                                                      | `feature/calculator/state` | [code organization → state](../../../../../standards/shared/code-organization.md#state)     | feature tests                                                            |
| Cached lookups per code and term  | Next.js `'use cache'`, `cacheLife('hours')` | catalog freshness; protects the shared rate limit (BF-003)                                                                                                                  | `data-access/loaders`      | [rendering and caching](../../../../../architecture/site/platform/rendering-and-caching.md) | data-access tests                                                        |
| Browser print, no PDF library     | CSS `@media print`                          | no bundle cost, works offline; a server PDF rejected (backend/hosting cost)                                                                                                 | `ui/calculator/frame`      | —                                                                                           | component test of print-only blocks; manual print check after permission |

No ADR: no new application, framework, hosting, state or transport approach.

## Actual map after stage 2

The planned map above was compared with the code at the end of stage 2. Differences:

| Planned                                                | Actual                                                                                                                                                                                    | Why                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `data-access/.../loaders/resolve-codes.ts`             | `loaders/lookup-products.ts` (`lookupCalculatorCatalog`, `searchCalculatorCatalog`)                                                                                                       | one loader resolves codes and pasted names with the same limit of 4 reads                  |
| mapper inside `contracts/product-contracts.ts`         | `mappers/calculator-product.mapper.ts`; `contracts/` keeps only the type aliases                                                                                                          | the site data-access layout has a `mappers/` role folder                                   |
| Server Function `resolveCalculatorCodes`               | `lookupCalculatorProducts` (codes and names)                                                                                                                                              | as above                                                                                   |
| `seo/.../json-ld/calculator/calculator-breadcrumbs.ts` | `seo/src/lib/json-ld/calculator-breadcrumbs.ts`                                                                                                                                           | one JSON-LD page needs no page folder; a lone subfolder is a wrapper folder (audit AF-002) |
| UI props in `frame/`                                   | `ui/src/lib/calculator/view/` (`calculator-view.tsx` composes the blocks, `calculator-ui-props.ts`)                                                                                       | keeps `frame/` at 5 files and gives the island one view entry                              |
| —                                                      | `model/.../lines/calculator-lines.ts`, `model/.../paste/paste-additions.ts`                                                                                                               | pure line building and paste additions moved out of the feature hooks                      |
| send state inside the calculator store                 | `feature/.../state/calculator-order.ts` (own store)                                                                                                                                       | the store stays under 200 lines; order and lines change independently                      |
| `use-calculator-sheet`, `use-calculator-send`          | `use-calculator-runtime` (stores, restore, lookups, submit), `use-calculator-search`, `use-calculator-paste`, `use-calculator-tools` (share, print, phone sheet), `calculator-actions.ts` | the runtime hook owns both stores; tools group the platform actions                        |
| —                                                      | `ui/src/lib/checkout/summary/order-legal-note.tsx`                                                                                                                                        | the offer/privacy note is shared by checkout and the calculator instead of copied          |
