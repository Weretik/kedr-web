# Order calculator — business rules and scenarios

## Business rules

### R-001 — Public page for anonymous visitors

The calculator is at `/{locale}/order-calculator` for `uk` and `ru`, needs no sign-in and shows the site retail prices in UAH, the same as the catalog. Every visible text exists in Ukrainian and Russian.

### R-002 — A line is one public product

A line is one product that the public catalog shows, identified by its 1C code (`Артикул`). A product the catalog does not show cannot be added. The same product never appears twice: adding it again adds to its quantity.

### R-003 — Quantity

Quantity is a whole number from 1 to 1000 (the cart rule). A value outside the range is not clipped silently: the field shows an error and keeps the last valid quantity. Zero does not delete a line; deleting is a separate action. A merge whose sum would pass 1000 is not applied: the line keeps its quantity and the customer sees why (the cart rule: overflow is never clipped).

### R-004 — Find and add

Search starts from 2 characters. An exact 1C code match comes first and is marked; other results follow by name. The customer chooses a product and a quantity (default 1) and adds it; the search field is ready for the next product.

### R-005 — Paste a list

The customer pastes up to 100 non-empty lines. Each line is read as code and quantity in any of these forms: `12345 20`, `12345 - 20`, `12345;20`, `12345,20`, `12345<Tab>20` (Excel), `12345 x20`, `12345 х 20`, `12345 20 шт`, `арт. 12345 — 20 шт.`, `12345` alone (quantity 1, marked). Leading list numbering (`1.`, `1)`) is ignored. A line without a number is searched by name. Every line gets exactly one outcome:

| Outcome                 | Meaning                                 | What the customer sees                     |
| ----------------------- | --------------------------------------- | ------------------------------------------ |
| recognised              | one public product, valid quantity      | ready to add                               |
| recognised, unavailable | found, but not orderable (R-007)        | ready to add, with the reason              |
| merged                  | same product as another line            | quantities summed, note on the line        |
| quantity assumed        | no quantity on the line                 | quantity 1, highlighted for review         |
| ambiguous               | a name matches several products         | choose one of up to 5 products, or skip    |
| not found               | no public product with this code        | the line text, «не знайдено», edit or skip |
| bad quantity            | zero, negative, fractional or over 1000 | the line text and the reason, edit or skip |
| unreadable              | no code and too short to search         | the line text, edit or skip                |

Recognised lines are added in one action («Додати N позицій»). Problem lines stay in the paste panel for correction; nothing is added in a guessed way.

### R-006 — Lines and totals

Each line shows code, name with photo, unit price, quantity, and line sum. The summary always shows the number of positions, the number of units and the total in UAH. Only orderable lines count in the units and the total; unavailable lines are counted separately. A calculation holds up to 100 lines.

### R-007 — Orderable or not, and why

A product is orderable when it is in stock and has a positive price (the existing product purchase policy). Otherwise the line stays visible, greyed, outside the total and outside the order, with one reason: «Немає в наявності», «Ціну уточнює менеджер», or «Більше не продається» (the code is no longer public). The summary says how many lines will not be sent and offers to remove them all.

### R-008 — Prices are always current

Prices and availability are read from the catalog when the calculation opens (reload, restore, shared link) and when a line is added. Stored or shared data holds only codes and quantities. When a price differs from the one shown before in this browser, the line shows «Ціна змінилась» with the old price.

### R-009 — Kept after reload

The calculation (codes and quantities) is saved in this browser after each change and restored after a reload. It is separate from the cart: the calculator never changes the cart and the cart never changes the calculator. Contacts are kept in memory only.

### R-010 — Share as a link

«Поділитися» gives a link that reopens the same codes and quantities on any device, in the language of the page. The link holds no prices and no personal data. When the browser already has a different calculation, opening a link shows the linked one and keeps the previous one, which can be returned in one click until the next change.

### R-011 — Print and PDF

«Друк / PDF» opens the browser print dialog with a clean A4 layout: company name and phone, date, the lines with code, name, price, quantity and sum, totals, unavailable lines in a separate block, and the note that prices are retail on the date shown and are not an invoice. No site header, footer, buttons or fields are printed.

### R-012 — Send to a manager

Sending uses the existing anonymous quick order with the same contact rules as checkout: name 3…30 characters, phone `+38 (0XX) XXX-XX-XX`, optional comment up to 800 characters. Only orderable lines are sent, with their current price. Each attempt has one idempotency key, reused on a retry of the same data and renewed after a change, success or conflict. While sending, lines and fields are locked and a second press does nothing. A created order shows its short number, the sent total and what happens next; the saved calculation is then cleared. A validation error keeps everything for correction; an uncertain result (network, timeout, 5xx) says the order may have arrived and offers the manager's phone before any repeat.

### R-013 — The page has its own look, the site does not change

The calculator has its own design concept inside the site frame, in light and dark themes. Its styles apply only inside the page. No existing page changes, except the new entry links (R-014).

### R-014 — Entry points

The calculator is linked from: the desktop category row next to «Співпраця» and the phone menu, the «Співпраця» page (a call to action for list orders), and the footer. All are real links in the server HTML.

### R-015 — Search engines

The calculator page is indexable with its own title and description in both languages, a self canonical and language alternates, and is listed in the sitemap. Shared calculations do not create new URLs for search engines.

### R-016 — No personal data outside the order

Name, phone and comment go only into the order request. They are not put in the URL, browser storage, logs or analytics.

## Acceptance scenarios

### SC-001 — Empty calculator opens

- **Given** a visitor with no saved calculation
- **When** they open `/uk/order-calculator` (or `/ru/…`)
- **Then** they see the title, a short how-to with list examples, search, the paste action, an empty table with a hint and a zero summary; send, share and print are not offered yet; the site header, footer and a link back to the catalog are present.

### SC-002 — Add a product by exact code

- **Given** an empty calculation
- **When** the visitor types a 1C code of a public product and chooses the marked exact match with quantity 20
- **Then** the line shows the code, name, photo, unit price, quantity 20 and the line sum; the summary shows 1 position, 20 units and the total.

### SC-003 — Add a product by name

- **Given** search text of at least 2 letters
- **When** results appear and the visitor chooses one product
- **Then** that product is added with quantity 1 and the search is cleared and focused for the next product.

### SC-004 — Search finds nothing or fails

- **Given** search text that matches no public product, or the catalog does not answer
- **When** the results would appear
- **Then** the visitor sees «Нічого не знайдено» with a hint to check the code, or a retry message; the calculation is unchanged.

### SC-005 — Adding a product that is already in the list

- **Given** a line with quantity 20
- **When** the same product is added with quantity 30
- **Then** there is still one line, with quantity 50, and a short note says the quantities were merged.

### SC-006 — Change quantity and remove a line

- **Given** a filled calculation
- **When** the visitor sets a quantity with the field or the − / + buttons, or removes a line
- **Then** the line sum, units and total change at once; an invalid quantity (0, 1001, «abc», 2.5) shows an error and keeps the last valid value; a removed line can be returned with «Повернути» until the next change.

### SC-007 — Paste a clean list

- **Given** a pasted list of 25 lines in mixed forms (`12345 20`, `12345;20`, Excel tab, `арт. 12345 — 20 шт.`)
- **When** the visitor presses «Розпізнати»
- **Then** progress is shown, all 25 lines are recognised, and «Додати 25 позицій» adds them in one step.

### SC-008 — Paste a list with problems

- **Given** a pasted list with an unknown code, a name that matches several products, a duplicate code, a line without quantity, a quantity of 0 and an unavailable product
- **When** the visitor presses «Розпізнати»
- **Then** the result groups lines by outcome (R-005) with counts; recognised and unavailable lines can be added; the ambiguous line offers up to 5 products to choose; the not-found and bad-quantity lines stay editable in place; nothing is added before the visitor confirms.

### SC-009 — Paste more than 100 lines, or exceed the calculation limit

- **Given** a paste of 130 lines, or a calculation of 90 lines and a paste of 20 recognised lines
- **When** the visitor recognises or adds them
- **Then** only the first 100 lines are read, or only lines up to 100 positions are added, and a message says how many were left and why.

### SC-010 — Unavailable products are clear

- **Given** lines for a product out of stock, one without price and one no longer public
- **When** the calculation is shown
- **Then** each such line is greyed with its reason, has no line sum in the total, the summary says «3 позиції не буде надіслано» with «Прибрати їх», and the order would contain only orderable lines.

### SC-011 — Long calculation stays usable

- **Given** a calculation of 100 lines
- **When** the visitor scrolls and edits on a phone or a desktop
- **Then** the totals and the send action stay in reach (sticky summary on desktop, bottom bar on a phone) and editing a quantity responds within the INP budget.

### SC-012 — Restore after reload, with current prices

- **Given** a saved calculation whose product price changed and one product went out of stock
- **When** the visitor reloads the page
- **Then** the same lines and quantities come back with current prices; the changed line shows «Ціна змінилась» with the old price; the out-of-stock line shows its reason; no empty state flashes before the restore.

### SC-013 — Browser storage unavailable

- **Given** storage is blocked or full
- **When** the visitor works with the calculator
- **Then** the calculator works in this tab and a quiet note says it will not be kept after a reload; sharing still works.

### SC-014 — Share a calculation

- **Given** a calculation with lines
- **When** the visitor presses «Поділитися»
- **Then** on a phone the system share sheet opens with the link, on a desktop the link is copied with a confirmation; the link contains only codes and quantities.

### SC-015 — Open a shared link

- **Given** a shared link and a browser that already has a different saved calculation
- **When** the link is opened
- **Then** the linked calculation is shown with current prices, a banner says it came from a link and offers «Повернути мій розрахунок», and the address bar no longer shows the shared part after it is applied; invalid or unknown parts of the link are reported like paste problems.

### SC-016 — Print or save as PDF

- **Given** a calculation with orderable and unavailable lines
- **When** the visitor presses «Друк / PDF»
- **Then** the browser print dialog opens with the clean layout of R-011 on A4, with long lists continuing on the next pages and the table header repeated.

### SC-017 — Send to a manager: success

- **Given** a calculation with orderable lines and valid name and phone
- **When** the visitor presses «Надіслати менеджеру»
- **Then** the button shows «Надсилаємо…», the lines and fields are locked, a second press sends nothing; after the order is created the page shows the short order number, the sent total and that a manager will call; the saved calculation is cleared and «Новий розрахунок» starts over.

### SC-018 — Send: invalid contacts or rejected order

- **Given** an empty name or an incomplete phone, or the backend answers 400 or 409
- **When** the visitor sends
- **Then** errors appear next to the fields or above the form, everything entered is kept, and the next attempt after a change uses a new idempotency key.

### SC-019 — Send: uncertain result

- **Given** the network fails, the request times out or the backend answers 5xx or 429
- **When** the visitor sends
- **Then** the page says the order may have arrived, shows the manager's phone and offers «Спробувати ще раз», which repeats with the same idempotency key so a manager never gets two orders; nothing is repeated automatically.

### SC-020 — Nothing orderable to send

- **Given** a calculation where every line is unavailable
- **When** the visitor looks at the summary
- **Then** the send action is disabled with the reason «Немає товарів, які можна замовити», while share and print stay available.

### SC-021 — Language and theme

- **Given** a filled calculation
- **When** the visitor switches between `uk` and `ru` or between light and dark
- **Then** the same lines and quantities stay, names come in the chosen language, all texts are translated, and both themes keep readable contrast.

### SC-022 — Entry points and back to the catalog

- **Given** any site page
- **When** the visitor looks at the category row (desktop), the phone menu, the «Співпраця» page or the footer
- **Then** a link «Калькулятор замовлення» / «Калькулятор заказа» leads to the page in the same language; on the page, «До каталогу» leads to `/{locale}/catalog`; no other part of these pages looks different.

### SC-023 — Search engines

- **Given** the production indexing gate is on
- **When** a crawler fetches `/uk/order-calculator`
- **Then** it gets status 200, its own title and description, self canonical, `uk-UA`/`ru-UA`/`x-default` alternates, H1 and how-to text in the HTML, and the page is in the sitemap; a shared link adds no new URL.

### SC-024 — No personal data outside the order

- **Given** the visitor typed a name, phone and comment
- **When** they share, print, reload or the page records anything
- **Then** none of these values are in the link, the print, browser storage or logs.

## Examples

| Pasted line                            | Outcome                                                                                |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| `12345 20`                             | code 12345, quantity 20                                                                |
| `12345;20`, `12345,20`, `12345<Tab>20` | code 12345, quantity 20                                                                |
| `1. 12345 x 20 шт`                     | code 12345, quantity 20 (numbering ignored)                                            |
| `арт. 12345 — 20 шт.`                  | code 12345, quantity 20                                                                |
| `12345`                                | code 12345, quantity 1, «перевірте кількість»                                          |
| `12345 0`, `12345 2,5`, `12345 1500`   | bad quantity                                                                           |
| `ручка Apecs 20`                       | search by name «ручка Apecs», quantity 20; one match → recognised, several → ambiguous |
| `99999999 5`                           | not found                                                                              |
| `шт`                                   | unreadable                                                                             |

## Deferred scenarios

- Custom analytics events (calculator opened, list pasted, order sent): deferred to the site GA4 events work, which is a separate open item; owner: Weretik.
- Moving a calculation into the cart, or the cart into the calculator: not asked; owner decision after the first release.
- Personal customer prices after sign-in: out of scope by the task.
