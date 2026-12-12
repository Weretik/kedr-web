# Observable behavior

## R-01 Entry

Offer a localized order calculator link in the cart drawer above its contents, including when empty. The calculator has its own list, the catalog return link, language choice and the current site theme. Both locales support all actions.

- **SC-01** Given a Russian-speaking visitor with two items in the cart, when they open the calculator, switch to Ukrainian and return to the catalog, then their lines persist across language changes, both themes remain available and the original cart still holds two items.

## R-02 Product choice

Search by article number or name. Show the actual article, variant name, retail UAH price, stock status and an editable quantity starting at one. Never order a model at its starting price.

- **SC-02** Given an exact code within a multi-finish model, when the visitor confirms 20, then only that finish appears with its own unit price and subtotal.
- **SC-03** Given a name with several matches, when the visitor pages through results and chooses a variant, then only their choice can be added. Given a newer search, when an earlier answer arrives late, then the newer results remain.
- **SC-04** Given a search, when it is loading, returns nothing or fails, then the visitor sees progress, a suggestion to refine, or a retry respectively, with existing lines intact.

## R-03 Paste and review

Accept at most 100 nonblank rows and 16 KiB of text per paste. Preserve original line numbers, trim whitespace and ignore blank lines. Accept a decimal article followed by a positive integer quantity separated by spaces, a tab, x/X, Cyrillic х/Х, ×, *, colon, semicolon or a spaced dash. Allow surrounding spaces and optional шт or шт. suffix. Treat a comma, fractional number, missing amount or extra number as needing correction. Never guess which number to use. Example input follows.

```text
10421 × 20
10422  20
10423;40 шт.
```

- **SC-05** Given the example and a repeated first article with quantity 2, when the visitor checks once and confirms, then four source rows become three positions with 22, 20 and 40 units. A second click cannot add them twice.
- **SC-06** Given good, unknown, ambiguous, unavailable and temporarily failed rows, when recognition finishes, then each problem shows its row, source, reason and correction, selection or retry. Only explicitly confirmed ready rows enter the list. Remaining problems stay editable until fixed or discarded, with a warning before checkout. Retrying never imports a previous success.
- **SC-07** Given too much input, more than 100 distinct positions after merging or a duplicate group above 1000 units, when reviewed, then show the limit and reject the oversized input or offending group without truncation or partial writes to that group.

## R-04 Arithmetic and eligibility

Keep first-add order. Show distinct positions, units and goods total continuously. Each committed row shows quantity, price and extended price. Use catalog formatting and sum unrounded price times quantity before display. Label delivery as excluded. Quantities are integers 1–1000. Removal is explicit.

- **SC-08** Given 20 handles at 385 and 40 hinges at 68, when handles change to 21, then two positions, 61 units and 10 805 UAH appear. Removing the hinges leaves 8 085 UAH. Empty, zero, decimal and overflow edits retain the last valid summary and block confirmation until corrected or reverted.
- **SC-09** Given a restored line with missing price, missing product, no stock or failed lookup, when the list opens, then the corresponding reason and retry or removal are visible. Show known price and extension if available, otherwise a dash. Count all requested units but label the subtotal as available goods only. Block sending until every line qualifies.

## R-05 Restore and share

Save committed identities and quantities on this device. Reopen in the original order at current catalog prices. Explain that prices may change and anyone with the link can see the list.

- **SC-10** Given a saved list, when the page reloads, then prices and stock are checked again before sending is enabled. If storage is denied or corrupt, warn and keep the editor usable without overwriting unread data.
- **SC-11** Given another local draft, when a valid shared link opens, then preview the incoming list and offer replace or keep mine. With no local draft open it directly. A malformed link leaves saved work intact. If copying fails, offer selectable text. No customer details travel with the link.

## R-06 Print

- **SC-12** Given a long or partially unavailable calculation, when printing or saving as PDF, then the light paper layout includes date, article, name, status, quantity, unit and line prices, counts and labeled UAH subtotal across pages. It omits controls and contacts.

## R-07 Request a call

Use existing quick-order contact rules. Require trimmed name of 3–30 characters and a complete +38 (0XX) XXX-XX-XX phone. Allow an optional trimmed comment up to 800 characters. The manager confirms by phone.

- **SC-13** Given empty, blocked or unresolved work or invalid contacts, when sending is attempted, then explain the first obstacle and send nothing. A visitor can fix it without losing other input.
- **SC-14** Given valid contacts and lines, when the visitor sends twice rapidly, then one submission runs with editing locked. Only a confirmed order shows its short number, submitted total and next step. Clear calculator data and contacts, preserve the cart and offer a fresh calculation.
- **SC-15** Given a rejected order or conflict, when the answer arrives, then keep the list and contacts, identify the issue and allow a corrected submission.
- **SC-16** Given a timeout or unreadable answer, when status is uncertain, then advise checking with the manager, retain the draft and never retry automatically. An explicit unchanged retry in this session repeats the same attempt. Changed details begin another attempt.

## R-08 Discovery and accessibility

- **SC-17** Given either localized address, when a crawler reads site navigation and indexing instructions, then the utility is excluded from indexing and sitemaps and customer information is absent from page descriptions.
- **SC-18** Given a narrow phone, keyboard navigation or enlarged text, when editing a long list in either language and theme, then controls remain reachable, the summary does not obscure the last row and status changes are announced without stealing focus.
