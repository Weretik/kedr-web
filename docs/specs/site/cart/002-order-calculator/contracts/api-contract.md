# Order calculator — API contract

## Source, version and origin

- Snapshot: `docs/contracts/openapi/openapi.json`, synced from KedrStore `master` by `npm run contracts:sync`; generated types in `@shared/api-contracts`. Checked on `main` at `de28fce` (2026-12-12).
- No backend or contract change in this feature. Every gap below has a workaround inside the current contract and a backend follow-up.

| Operation id        | Method and path                                             | Scenarios                                    | In the snapshot | Consumer owner                                                             |
| ------------------- | ----------------------------------------------------------- | -------------------------------------------- | --------------- | -------------------------------------------------------------------------- |
| `getPublicProducts` | `GET /api/catalog/{lang}/products?searchTerm&sort&pageSize` | SC-002…SC-004, SC-007…SC-010, SC-012, SC-015 | yes             | `libs/site/cart/data-access/src/lib/loaders/` (planned)                    |
| `createQuickOrder`  | `POST /api/orders` with `Idempotency-Key`                   | SC-017…SC-019                                | yes             | existing `libs/site/cart/data-access/src/lib/orders/create-quick-order.ts` |

Both go through the existing server-only `site-shared-api-client`: `siteApiGet` (catalog paths only, retries a brief failure) and `siteApiCreateQuickOrder` (fixed anonymous POST, `no-store`, no automatic retry).

## Operations

| User intent                                    | Operation           | Request mapping                                                                                                                                                                                  | Success mapping                                                                                          | Errors and visible result                                                                         |
| ---------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Search by code or name                         | `getPublicProducts` | `searchTerm` = trimmed text (2…100 chars), `sort=IdAsc`, `pageSize=20`, `lang` = page locale                                                                                                     | rows → `CalculatorProduct`; the row whose `id` equals the typed number is the exact match and goes first | `400` → «Перевірте запит»; unavailable → retry message (SC-004)                                   |
| Resolve one code (paste, restore, shared link) | `getPublicProducts` | `searchTerm` = code, `sort=IdAsc`, `pageSize=100`                                                                                                                                                | the row with `id === code` or none                                                                       | none → `not-public` / `not-found`; unavailable → `lookup-failed`, retry for that line             |
| Resolve a name line in a paste                 | `getPublicProducts` | `searchTerm` = name text, `sort=AvailabilityThenName`, `pageSize=5`                                                                                                                              | 1 row → recognised; 2…5 rows → ambiguous with choices; 0 → not found                                     | as above                                                                                          |
| Send to a manager                              | `createQuickOrder`  | existing `buildCheckoutCommand`: `firstName`, `phone`, `comment`, `lines[]` of orderable lines (`productId` = code as string, `title`, `unitPrice`, `quantity`); `Idempotency-Key` = attempt key | `orderId` (UUID) → created; short number = first 8 characters                                            | existing mapping: `400` validation, `409` conflict, network/timeout/5xx/429/malformed → uncertain |

### Why `sort=IdAsc` finds the exact code

The public search is a substring `ILIKE` over `"{code} {name}"` (KedrStore `ProductListProjection.BuildSearchText`), so the term `12` also matches `123`, `5120` and names containing `12`. Any other code that contains the digits of `N` is larger than `N`, so with `sort=IdAsc` the exact code is ahead of every longer code; only products with a smaller code whose **name** contains the digits can come first. `pageSize=100` makes a miss practically impossible; when the page is full and the code is not in it, the line is `lookup-failed` with a retry, never a wrong product. Covered by BF-001.

## Client projection

- Private aliases over the generated `ProductListRowDto` stay in `libs/site/cart/data-access/src/lib/contracts/`; UI and model never see DTOs.
- `price: null` or `≤ 0` → `unitPrice: null` → `no-price`; `inStock: false` → `out-of-stock` (the existing product purchase policy).
- `photo` empty → no `imageUrl` → neutral placeholder.

## Caching and request budget

- Code and term lookups are cached reads (`'use cache'`, `cacheLife('hours')`, tags `catalog` and `catalog:products`), the same freshness as the catalog lists and search, so a calculation never shows a price different from the catalog page next to it. A failed read is not cached (it throws inside the cache scope, as `getSiteModel` does).
- A paste resolves distinct codes only, at most 4 at a time, at most 100 per action; the client calls one Server Function per paste and receives all outcomes at once.
- Search is debounced by 300 ms on the client, needs 2 characters, and cancels the previous request.

## Mutations and repeats

| Mutation                               | Key                                                                                                                                          | Reuse                                                     | Renew                                                             | Pending lock                                                         | Retry                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------- |
| Send to a manager (`createQuickOrder`) | `Idempotency-Key`, one UUID per attempt, held in the calculator send state (memory only), created by the existing cart `order-attempt` logic | a repeat of the same lines and contacts after `uncertain` | after a change of lines or contacts, after `created`, after `409` | button and inputs locked while `pending`; a second submit is ignored | only by the visitor's «Спробувати ще раз», never automatic |

Catalog reads are safe and need no key.

## Backend follow-ups

| ID     | Gap                                                                                                                         | Workaround now                                                               | Proposed backend change                                                                                                             |
| ------ | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| BF-001 | No exact lookup by 1C code; search is a substring match                                                                     | `sort=IdAsc`, `pageSize=100`, exact `id` filter on the site server           | `codes` (or `ids`) filter on `getPublicProducts`, exact match                                                                       |
| BF-002 | No batch lookup: a paste of 100 codes is up to 100 reads                                                                    | distinct codes, concurrency 4, per-code cache                                | one call that takes up to 100 codes and returns the found ones                                                                      |
| BF-003 | The `PublicSearch` limit (300 per minute per caller address) counts the site server as one caller, so all visitors share it | cache, debounce, concurrency limit; a 429 becomes `lookup-failed` with retry | let the site's server call identify the visitor's address (trusted forwarded header) or give the site's server its own higher limit |
| BF-004 | `createQuickOrder` does not state a maximum number of lines                                                                 | the site sends at most 100 lines                                             | document the limit in the contract and validate it                                                                                  |
| BF-005 | The list row has `inStock` only, no stock quantity or pack size                                                             | show available / not available only                                          | add `stock` and `quantityInPack` to the list row to warn when the quantity is above stock                                           |

## Contract checks

- `npm run contracts:check` — the snapshot and generated types are in sync (no change expected).
- `npm run contracts:drift` — the snapshot equals KedrStore `master` (CI).
- Data-access unit tests use typed fixtures of `ProductListRowDto` and the existing quick-order response cases.
