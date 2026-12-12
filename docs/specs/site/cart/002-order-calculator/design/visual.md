# Order calculator — visual design (concept «Накладна»)

Screens of every state: [concept/README.md](concept/README.md). Interactive mockup: [concept.html](concept.html) (`?state=empty|filled|paste|sending|success|error|invalid|shared|print&theme=light|dark&lang=uk|ru`). Demo products and prices are illustrative.

## Idea

The calculator is a **work tool**, so it looks like the paper a hardware buyer already knows: an order sheet («накладна») lying on a desk, and a cash-register tape with the total next to it.

- **The sheet** is one warm paper surface with ruled rows, a heavy rule under its heading, and numbers in tabular monospace (JetBrains Mono is used only for codes, prices, quantities and sums — data, not decoration). The first row of the sheet is where you type: search or paste, then the lines below.
- **The tape** is a dark (light in dark theme) summary block: positions, units, «Разом» in large figures, then the contact form on paper below it. On a phone it becomes a bottom bar with the total and «Оформити», which opens the tape as a bottom sheet.
- **Colour means state, never decoration:** green marks only «recognised / added / sent», amber «check this», red «cannot be used». Ink (near-black) is the only button colour. Kedr brand green stays for the shell and success marks.

This is new inside the site (the catalog uses white cards and green accents); it shares the site fonts (Onest, JetBrains Mono, already self-hosted), icons (lucide, stroke 1.75), radii (8 px controls) and the header/footer, so it still reads as Kedr.

## Layout

| Width       | Layout                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 1024 px   | breadcrumb «До каталогу», H1 with lead and toolbar (share, print, clear); sheet (fluid) + tape (372 px, sticky)                                                                 |
| 600–1023 px | one column; tape below the sheet; bottom bar                                                                                                                                    |
| < 600 px    | compact title, toolbar icons with short labels; lines become two-row cards (photo, name, code · price; quantity left, sum right); bottom bar with total; form in a bottom sheet |
| print       | A4 sheet only: company, date, page address, lines, totals, unavailable lines, note «не є рахунком»                                                                              |

## States

| State                        | What the customer sees                                                                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Before hydration / restoring | H1 and how-to from the server; skeleton rows; «Оновлюємо ціни…»                                                                                                                                               |
| Empty                        | three steps, examples of list forms, «Вставити приклад»; toolbar and send disabled                                                                                                                            |
| Search open                  | combobox list with photo, code, name, price; exact code marked «точний артикул»; ↑↓ Enter                                                                                                                     |
| Search empty / failed        | «Нічого не знайдено — перевірте артикул» / «Не вдалося завантажити, спробуйте ще раз»                                                                                                                         |
| Filled                       | ruled lines; line sum; totals in the tape and in the sheet footer                                                                                                                                             |
| Line notes                   | «Кількість додано до наявного рядка» (green), «Ціна змінилась» + old price (amber), «Немає в наявності» / «Більше не продається» (red), «Ціну уточнює менеджер» (amber); blocked lines greyed and without sum |
| Removed line                 | dark toast «Рядок … прибрано · Повернути» until the next change                                                                                                                                               |
| Paste                        | textarea with line numbers; result list with counts per outcome, choices for ambiguous lines, inline edit and «Пропустити» for problem lines, «Додати N позицій»                                              |
| Limit reached                | notice «Додано 10 з 20: у розрахунку може бути до 100 позицій»                                                                                                                                                |
| Storage off                  | quiet line under the sheet heading «Розрахунок не збережеться після перезавантаження»                                                                                                                         |
| Shared link                  | info banner «Відкрито розрахунок з посилання» + «Повернути мій розрахунок»                                                                                                                                    |
| Sending                      | «Надсилаємо…» with spinner, inputs and lines dimmed and locked                                                                                                                                                |
| Success                      | receipt: check mark, short number, sum, positions, lines read-only, print, «Новий розрахунок»                                                                                                                 |
| Invalid                      | amber banner «Перевірте контакти», field errors under the fields                                                                                                                                              |
| Uncertain                    | red banner «Не вдалося дізнатися, чи дійшло замовлення», manager phone, «Спробувати ще раз»                                                                                                                   |
| Nothing orderable            | send disabled with «Немає товарів, які можна замовити»                                                                                                                                                        |

## Tokens (scoped)

Declared on `[data-calculator]` and `.dark [data-calculator]` in the calculator CSS module; nothing is added to `global.css`.

| Token                                    | Light                             | Dark                              | Use                                  |
| ---------------------------------------- | --------------------------------- | --------------------------------- | ------------------------------------ |
| `--oc-desk`                              | `#EEECE6`                         | `#0F100E`                         | page background under the sheet      |
| `--oc-paper` / `--oc-paper-2`            | `#FBFAF6` / `#F4F2EC`             | `#171915` / `#1D201B`             | sheet, entry row                     |
| `--oc-rule` / `--oc-rule-strong`         | `#DCD8CD` / `#B9B3A4`             | `#2C3029` / `#454A40`             | ruled lines, field borders           |
| `--oc-ink` / `--oc-ink-2` / `--oc-ink-3` | `#171A16` / `#545A50` / `#62685C` | `#ECEBE4` / `#B3B6A9` / `#959A8C` | text levels, primary button          |
| `--oc-ok` / `--oc-warn` / `--oc-bad`     | `#2A7323` / `#8A5A08` / `#A6281C` | `#86D277` / `#E9B357` / `#FF9D8E` | state text on their soft backgrounds |
| `--oc-tape` / `--oc-tape-fg`             | `#171A16` / `#F3F1EA`             | `#ECEBE4` / `#171915`             | summary tape (inverted to the sheet) |

All text pairs pass WCAG AA (≥ 4.5:1 for body, ≥ 3:1 for the 34 px total); checked by [calculator-theme.spec.ts](../../../../../../libs/site/cart/ui/src/lib/calculator/frame/calculator-theme.spec.ts) (stage 2 raised light `--oc-ink-3` from `#6F7569` to `#62685C`: 4.2:1 on the entry row; the tape's secondary text is `#C4C7BB` light / `#4A4E44` dark).

## Accessibility

Combobox pattern for search (`aria-expanded`, `aria-activedescendant`); paste results as a list with outcome text, not colour only (icon + words); quantity buttons named with the product («Збільшити кількість: Ручка Apecs…»); totals in a polite live region; errors linked with `aria-describedby`; focus moves to the first problem after «Розпізнати» and to the receipt heading after success; 44 px touch targets; 16 px editable text on phones; motion only for the toast and the row flash, both off with `prefers-reduced-motion`.

## Rejected alternatives

| Alternative                                              | Why rejected                                                                                                       |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Catalog look (white product cards in a grid)             | slow for a list of 20–100 positions; cannot compare quantities and sums in one glance; does not read as a tool     |
| Step-by-step wizard (find → check → contacts)            | hides the total while editing; extra clicks for repeat buyers; the task asks for totals «at all times»             |
| Full spreadsheet clone (every cell editable, Excel-like) | strong on desktop, poor on phones and with a screen reader; risks wrong edits of codes; paste covers the Excel use |
| Reusing the checkout page look                           | the task requires a new concept; checkout is a short form for a few lines                                          |
| Paste in a modal dialog                                  | hides the list being added to; the inline panel keeps both visible                                                 |
| Dark-only «terminal» theme                               | contrasts with the site and fails the light theme requirement; the use scene (shop counter, office) is daylight    |

## Decisions for the owner

Defaults are in the concept; change any of them in the review.

1. Entry links: category row next to «Співпраця», phone menu, footer and the «Співпраця» page. Alternative: also a line in the cart drawer.
2. After a successful order the saved calculation is cleared (as the cart is). Alternative: keep it until «Новий розрахунок».
3. The calculator page is indexed by search engines. Alternative: `noindex` like checkout.
4. Unavailable lines stay in the calculation (greyed, not sent). Alternative: never add them from a paste.
