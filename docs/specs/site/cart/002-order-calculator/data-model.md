# Order calculator — data model

Presentation and client models of the calculator. They live in `libs/site/cart/model` (pure) and reuse the cart rules: quantity 1…1000 (`isCartQuantity`), contact validation (`validateCheckoutDraft`), and the quick-order command (`buildCheckoutCommand`, `CheckoutResult`).

## Entities

| Model                                  | Fields                                                                                                                                                                 | Rules                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `CalculatorEntry` (saved/shared)       | `code: number` (1C code), `quantity: number`                                                                                                                           | positive safe integer code; quantity 1…1000; unique by code                                   |
| `CalculatorProduct` (from the catalog) | `code`, `title`, `slug`, `imageUrl?`, `unitPrice: number \| null`, `inStock: boolean`                                                                                  | mapped from `ProductListRowDto` (`id`, `name`, `productSlug`, `photo`, `price`, `inStock`)    |
| `CalculatorLine` (on screen)           | `entry`, `product: CalculatorProduct \| null`, `status`, `previousUnitPrice?`                                                                                          | `status` is `loading`, `orderable`, `out-of-stock`, `no-price`, `not-public`, `lookup-failed` |
| `CalculatorTotals`                     | `positions`, `orderablePositions`, `units`, `total`, `blockedPositions`                                                                                                | units and total count only `orderable` lines; total rounded to kopiyky as the cart does       |
| `PasteLine`                            | `lineNumber`, `raw`, `kind` (`code` / `name` / `unreadable`), `code?`, `query?`, `quantity?`, `quantityIssue?`                                                         | parsed without the network                                                                    |
| `PasteOutcome`                         | one of `recognised`, `recognised-unavailable`, `merged`, `quantity-assumed`, `ambiguous` (with up to 5 `CalculatorProduct`), `not-found`, `bad-quantity`, `unreadable` | exactly one per line (R-005)                                                                  |
| `CalculatorSendState`                  | `idle`, `pending`, `created(orderId, total)`, `validation`, `conflict`, `uncertain`                                                                                    | mirrors the cart `CheckoutResult`; `requestKey` per attempt                                   |

Status from product facts uses the existing product purchase policy: not in stock → `out-of-stock`; in stock without a positive price → `no-price`; no exact public match for the code → `not-public`.

## Paste grammar

One line, after trimming and removing leading numbering `^\d{1,3}[.)]\s+`:

1. Words `арт`, `арт.`, `артикул`, `код`, `шт`, `шт.`, `штук`, `pcs` (any case, Ukrainian and Russian) are removed.
2. A comma or dot between two digit groups is a decimal mark when another number stands before it with a space (`12345 2,5` → quantity 2.5 → `bad-quantity`). Otherwise `;`, `,`, Tab, `-`, `—`, `x`, `х`, `*`, `×`, `=` are separators and become spaces (`12345,20` → code 12345, quantity 20).
3. Number tokens are found. One number → code with quantity 1 (`quantity-assumed`). Two or more numbers → the first is the code, the last is the quantity.
4. No number and at least 3 letters → name search; the last number token of a name line, if any, is its quantity.
5. Anything else → `unreadable`.

The parser's examples are the [behavior examples](requirements/behavior.md#examples) and become its unit tests.

## Share link format

`/{locale}/order-calculator#items=<code>x<quantity>,<code>x<quantity>`

- The calculation is in the URL **fragment**, which browsers never send to the server: the page stays one static URL, crawlers see no new URLs, and codes never reach server logs.
- Only codes and quantities; order of lines kept; at most 100 entries; invalid entries are reported like paste problems and skipped.
- Version marker for later changes: `#items=` is version 1; another key means another format.

## Browser storage

- Key `kedr_order_calculator_v1` in `localStorage`, value `{ "v": 1, "entries": [{ "code": 12345, "quantity": 20 }], "prices": { "12345": 245.5 }, "savedAt": "2026-12-12T10:00:00Z" }`.
- `prices` keeps the last shown unit price only to show «Ціна змінилась»; it is never used for the total or the order.
- One step of «Повернути мій розрахунок» keeps the replaced entries in memory only.
- Written after each change; read once after hydration; a broken value is ignored with the storage note of SC-013 and is not overwritten until the next change. Name, phone and comment are never stored.
- The cart key `cart_v1` is never read or written by the calculator.
