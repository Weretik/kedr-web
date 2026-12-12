# Order calculator — scope and outcome

## Goal

Let a customer build and price a whole order by themselves in a few minutes, from a list they already have, and hand it to a manager without phoning. Today the customer adds products one by one from catalog pages or calls a manager.

## In scope

- A new public page `/{locale}/order-calculator` for `uk` and `ru`, inside the existing site frame (header, footer, languages, light and dark themes) with its own design concept.
- Search by 1C code (`Артикул`) or name, and adding a product with a quantity.
- Pasting a ready list (one product per line: code and quantity in the loose forms people type), recognising it in one go, with feedback for lines that were not recognised, are ambiguous or have a bad quantity.
- Changing quantities and removing lines; unit price, line sum, number of positions, number of units and the total in UAH always visible.
- Clear marking of products that cannot be ordered, with the reason.
- Keeping the calculation after a reload; sharing it as a link that reopens the same calculation.
- Printing or saving as PDF from the browser in a clean layout.
- Sending the calculation to a manager through the existing anonymous quick order (`createQuickOrder`).
- Entry points from the existing site: category row and phone menu, the «Співпраця» page, the footer.

## Out of scope

Sign-in, personal customer prices, online payment, delivery cost, stock reservation, moving lines into or out of the cart, the Admin app, the Mobile app, any KedrStore backend or contract change (gaps become [backend follow-ups](../contracts/api-contract.md#backend-follow-ups)), custom analytics events (see [deferred scenarios](behavior.md#deferred-scenarios)).

## Actors and external systems

| Actor / system                                 | Role                                                                                          |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Anonymous visitor                              | Builds, shares, prints and sends a calculation                                                |
| Manager (Telegram, Admin «Замовлення з сайту») | Receives the quick order as today; no change                                                  |
| KedrStore API                                  | Public catalog reads (`getPublicProducts`) and the anonymous quick order (`createQuickOrder`) |
| Browser                                        | Local storage, clipboard, share sheet, print                                                  |

## Constraints

- Only the current OpenAPI snapshot `docs/contracts/openapi/openapi.json` (synced from KedrStore `master`); no new operations.
- Prices are the site retail prices that the catalog shows (the price the public list returns without `priceTypeId`).
- The site calls the API from its own server; client components never call the backend ([rendering and caching](../../../../../architecture/site/platform/rendering-and-caching.md#data-access)).
- The rest of the site must look exactly as before, except the new entry links.

## Non-functional requirements

There is no project-wide quality-targets document for the frontend; the targets below take the site's [performance budgets](../../../../../architecture/site/platform/rendering-and-caching.md#performance-budgets) and add numbers for this tool.

| Requirement            | Value                                                                                            | How to check                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Calculation size       | up to 100 lines per calculation and per paste; quantity 1…1000 per line (cart rule)              | model unit tests                                                             |
| Paste recognition time | 100 codes recognised in ≤ 6 s on a warm cache, ≤ 12 s cold; progress shown after 300 ms          | data-access test with fake latency; manual check on preview after permission |
| Search response        | suggestions appear ≤ 1 s after typing stops (300 ms debounce) on a warm cache                    | component test for debounce; preview check after permission                  |
| Page performance       | LCP ≤ 2.5 s (H1 text), INP ≤ 200 ms with 100 lines, CLS ≤ 0.1                                    | Lighthouse on preview after permission                                       |
| Network                | a failed lookup or send keeps the calculation; no automatic order retry                          | feature tests                                                                |
| API budget             | at most 4 concurrent catalog reads per paste, cached per code and per term                       | data-access tests                                                            |
| Accessibility          | WCAG 2.1 AA: keyboard-only flow, labels, live region for totals and results, 44 px touch targets | component tests and the visual checklist                                     |
| Privacy                | no name, phone or comment in the URL, storage, logs or analytics                                 | feature and storage tests                                                    |

## Open product questions

None blocking. The owner reviews the concept in pull request 1; decisions to confirm are listed in [visual design → decisions for the owner](../design/visual.md#decisions-for-the-owner).
