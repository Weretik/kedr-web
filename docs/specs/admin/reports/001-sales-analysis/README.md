# 001 — «Звіти»: sales analysis from the 1C report

- **Client:** React Admin (`apps/admin`)
- **Domain:** reports (new Admin domain `reports`), new menu block «Звіти»
- **Backend:** KedrStore spec `reports/001-sales-analysis` (new module Reports; contract source of truth)
- **Status:** Accepted by the owner 2026-12-16 («да пусть делает», backend as a separate module «отчёты», a separate group of buttons in the admin menu); implemented 2026-12-16, branch `feat/admin-sales-analysis-reports`
- **Source:** owner request of 2026-12-16: monthly 1C export «Покупатель - Товар» (Google Sheet «Sale Kedr», one tab per month) loaded into the admin, sales by month and the products that sag or sell over the norm

## Goal and scope

Given the owner uploads the months of the 1C report, when they open «Продажі по місяцях» they see quantity and turnover of each product by month with product and buyer filters, and when they open «Провисання та понаднормові продажі» and pick a month they see which products sell less or more than usual by the threshold.

**Out of scope:** stock and receivables, editing report lines, reading the Google Sheet from the server (the owner uploads .xlsx), charts.

## Rules

- **R-1.** Block «Звіти» in the menu, after «Робота», Admin only (backend `RequireAdminRole`); the routes are wrapped in `RequireRole` with `canViewReports`.
- **R-2.** «Завантаження продажів»: file picker for `.xlsx`, «Завантажити» disabled without a file and while it runs; every non-empty tab of the file is a month (the whole Google sheet in one upload); the result has a line per month (month, period, replaced or loaded, lines) and the totals (lines, buyers, products; unlinked counts with a link to «Звʼязки назв» as a warning); the backend message for a wrong file; the list of stored months, newest first, a month still running marked.
- **R-3 (redesigned by R-14).** «Продажі по місяцях»: product search (delayed 300 ms), buyer picker with search, 50 products a page; an unlinked product marked.
- **R-4 (layout replaced by R-13).** «Провисання та понаднормові продажі»: month (newest by default), threshold 5–300 % (default 30, checked before a request), «Кількість / Оборот»; what «зазвичай» means and the compared months; a note for a month still running and for no earlier months; sections «Провисання», «Понаднормові продажі», «Рідкісні товари» (with «Показано перші N» when cut).
- **R-5.** «Звʼязки назв»: tabs «Товари / Покупці», «Лише не звʼязані» (on), name search, pages of 50; the right panel searches candidates from the name without the unit, saves one link, shows «… звʼязано.». For a buyer the panel also has «Немає на сайті» (backend R-10, owner 2026-12-16): the buyer is not in the admin because 1C does not send it over SOAP; the row then reads «Немає на сайті — 1С не передає» (grey, not a warning), and a later upload links it once 1C sends the client.
- **R-6.** No "all OK" badges: only unlinked names and a running month are marked. Plain MUI tables inside `TableContainer`; no height limits on other blocks.
- **R-7.** Repeats: upload and link are locked while pending; no request key (the backend replaces the month and sets the link).
- **R-8 (charts, owner 2026-12-16).** «Продажі по місяцях»: above the table, «Оборот по місяцях» — bars per month of every filtered product (backend `monthTotals`), one chart per currency, never added; each product row has a column «Динаміка, шт.» with a small line of pieces over the stored months. «Провисання»: every row has «Графік», which opens the right panel with that product's months as bars (this month dark) and a dashed «Зазвичай» line in the row's measure and currency; the months come from «Продажі по місяцях» searched by the product name. Charts are `@mui/x-charts` (`BarChart`, `SparkLineChart`, `ChartsReferenceLine`); specs mock them, as jsdom cannot measure SVG.
- **R-9 (upload key, removed 2026-12-16 by the owner: upload only with the button).** The PowerShell block and its key are gone. The upload result counts rows that could not be read and lists the first of them (backend R-2).
- **R-11 (owner 2026-12-16: clear logic, project colors).** «Зазвичай» is made of up to 12 other stored months, the nearest before or after the chosen one (backend R-6), so January is compared with the rest of the year. The deviation page explains in plain words, one line each, what «Зазвичай», «Провисання», «Понаднормові продажі» and «Рідкісні» mean with the chosen threshold; with no other month it says «Немає інших місяців для порівняння». Every chart takes its colors from the admin theme through one hook `useChartColors` (bars and lines in the brand green, earlier months grey, the «зазвичай» line in the secondary text color). A currency with no turnover in any month gets no chart. Axis labels are short («12,5 тис.», y axis 64 px, x axis 32 px high) so the admin font fits; the tooltip keeps the exact amount.
- **R-10 (background upload, owner 2026-12-16, backend R-13).** The whole year in one request ran out of memory or time and the page showed «Сервер недоступний». Now «Завантажити» only sends the file: the answer (202) is the queued file and the page says «Файл прийнято. Він обробляється у фоні, стан оновиться сам.». «Останні завантаження» lists the last 20 files (name, received time, state: «У черзі» / «Обробляється» with a spinner, the reason in red for a refused file, «Місяців: N, рядків: M» when stored). While a file waits, the list asks again every 15 s (project polling rule) through a second subscription that is skipped once every file is finished; when a waiting file finishes, the months and the reports are read again. The newest stored file shows the result of R-2 and R-9; the newest refused file shows «Файл «…» не збережено: reason».

- **R-12 (variant A, owner 2026-12-16; backend R-14…R-16).** Dollars only: no hryvnia turnover anywhere in «Звіти»; «Оборот» counts USD lines, and the explanation says so. «Огляд продажів» (`/reports/overview`, first in the block): month picker with arrows and «Порівнювати з» (Звичайним місяцем / Минулим роком); four figures (оборот $, покупців, товарів, середній чек $) with the change to the base; «Оборот по місяцях, $» (this year green, last year grey, dashed «зазвичай», a running month dotted) beside «Головне за місяць» (up to five colored lines); «Хто дав ріст і хто падіння» with a «Товари / Покупці» switch; «Перестали брати» and «Нові цього місяця». Month and base are kept in the address.
- **R-13 («Провисання», variant A with B columns and the C panel).** Filters in one row of same-sized fields: month with arrows, «Порівнювати з» (Звичайним місяцем / Минулим роком), «Показувати» (Оборот, $ / Кількість, шт.; default «Оборот»), «Поріг» with %; all kept in the address (`month`, `base`, `measure`, `tab`, `threshold`). Each column has «Пошук» (every word of the name or the code) and the tables keep the admin height limit with their own inner scroll (owner 2026-12-17). Three equal cards «Провисання / Понаднорма / Рідкісні» on top (owner 2026-12-17 instead of tabs: the chosen one outlined in green, the money large in red / green / plain, «N позицій» small on the right; `role=tab`), each with its count and money from the products report. Below, «Товари» and «Покупці» side by side (two requests, `subject`), each 10 rows with «Показати всі N», inside the admin table height limit with inner scroll; columns «Зазвичай», «За <month>» («За листопад», owner 2026-12-17 instead of «Зараз»), «Різниця» (with %), and a button «Графік». «Графік» opens the right panel (backend item endpoint): a sentence, three numbers («За листопад» / Зазвичай or Рік тому / Різниця), the month bars with the «зазвичай» line (R-16 colors), «Хто взяв менше/більше» (for a buyer: which products) with «Інші N», and for a product «Картка товару в каталозі» (`/catalog?searchTerm=<code>`) and «Усі продажі товару» (`/reports/sales-by-month?product=<name>`, the search prefilled). Without last year's month the base «З минулим роком» asks to upload last year. The old R-8 deviation chart read from «Продажі по місяцях» is replaced.
- **R-22 («на складі був нуль», owner 2026-12-17).** A sagging product whose stock started or ended the chosen month at zero (backend reports/001 R-22, `stockOut`, needs «Рух товарів» of that month) gets a red mark «на складі був нуль» under its name in «Товари»: it sold less because it was missing, not because buyers took less. Buyers and over-norm rows get no mark.
- **R-23 (mean and median, owner 2026-12-17).** «Зазвичай» is the median of the compared months (backend reports/001 R-23), the average stands next to it. Charts: the median is a dotted blue line, the average a dashed yellow one (`useChartColors().median` / `.usual`), each named in the legend or on the line; «Огляд» line chart fits its y axis to the values (`lineAxisRange`, not from zero), bar charts keep zero. «Продажі по місяцях» bars get both lines over the year's whole months (`meanAndMedian`). «Графік» panel: «Медіана» and «Середнє» side by side, one-line titles (owner 2026-12-18: the word «зазвичай» is replaced by «медіана» wherever it meant the median: tables, cards, rules, sentences). Tables («Провисання», «Склад»: Не докупили, Що закупити, ABC) show the median in blue with «сер. N» under it (`UsualCell`); «Огляд» cards say «зазвичай N · сер. M»; the product card shows both.
- **R-14 («Продажі по місяцях», concept approved 2026-12-16).** One row of small fields: «Рік» (stored years, newest first, `year` in the address), «Показувати» (Оборот, $ / Кількість, шт., `measure`), «Товар», «Покупець». The chart «Оборот по місяцях, $» (or «Кількість по місяцях, шт.») has grouped bars per month of the chosen year: this year green, the same month last year grey (only when stored), the running calendar month pale («ще не повний»). The table shows only the chosen year's months, one number per cell (whole dollars or pieces, never hryvnia), a «Динаміка» sparkline in the same measure and «Разом, $ / шт.» of that year in bold; the table is height-limited with inner scroll; the admin-style `TablePagination` (25 / 50 / 100 rows, Ukrainian labels from the theme locale). The backend pages products by their total over all stored months; it has no year filter yet, so a product sold only in another year shows an empty row.
- **R-15 (motion, owner 2026-12-17: light, clear animations everywhere).** Blocks of every «Звіти» page fade in and rise 8 px once (300 ms, 60 ms apart, `Appear`); a list plays it again when its tab, month or measure changes; x-charts grow bars and lines on first draw. Only the running month moves forever: its pale bar breathes, the overview line ends in a pulsing point, and the dotted «на повний місяць» tail flows. Keyframes live in `ui/src/components/motion/report-motion.ts`; the admin theme turns all motion off under `prefers-reduced-motion`. x-charts 9 marks series by `data-series=<id>`, which the styles target.
- **R-16 (monthly analysis, owner 2026-12-17).** «Огляд» and «Провисання» open the newest whole month; the running month can still be chosen and is marked «(неповний)» (owner: «верни грудень с подписью что он неполный»). A running month is shown in whole-month terms everywhere (`wholeMonthItem` in the panel, `wholeMonthReport` in the tables and card totals: amounts × days in month / days uploaded), so «Зазвичай» is one number. The year is a separate select next to the month (`MonthPicker`): the month list holds only that year's months by name; changing the year keeps the month number when stored, else the newest whole month (`monthInYear`); arrows step through every month. The «зазвичай» line is dashed yellow in every chart (owner 2026-12-17). The panel «Графік» paints the lowest whole month red and the highest green, the chosen one dark grey and the running month pale (never the lowest or the highest); every month has its label («січ», with the year when months span two years). «Оборот по місяцях, $» has its own legend drawn as the lines look (solid year, dashed «<місяць> на повний місяць», grey last year, dashed «зазвичай N $»), and the tooltip names the month in full («Березень 2026»). «Огляд» has no «Порівнювати з» switch (owner 2026-12-17): each figure card shows «до звичайного» and «до <місяця> <року>» (the same month last year, when stored); growth and decline are against «зазвичай». «Перестали брати»: the dot tooltip is the month without the year, and months without purchases blink softly in red.

## Scenarios

| ID       | Scenario                                                                                                                                 |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| **SC-1** | Admin sees «Звіти» with four links; a manager does not see the block.                                                                    |
| **SC-2** | Upload sends `file`; the answer shows the numbers and the link to unlinked names; a 400 shows the text.                                  |
| **SC-3** | «Продажі по місяцях» asks for page 1 without filters; no months asks for the first upload.                                               |
| **SC-4** | Deviations ask for the newest month with 30 % and quantity; 2 % shows the range error; «Оборот» refetches.                               |
| **SC-5** | Name links list unlinked products; the panel searches «Ручка А» for «Ручка А (шт.)» and saves the link.                                  |
| **SC-7** | «Огляд продажів» asks for the newest month with «зазвичай»; arrows and «З минулим роком» refetch; a missing last year asks to upload it. |
| **SC-8** | «Провисання» asks products and buyers in dollars; the address sets month, base and measure; «Графік» opens the panel with who took less. |
| **SC-6** | Upload says «прийнято» and the list polls every 15 s while a file waits; it stops when all are finished.                                 |

## Design

New Admin domain generated with `npx nx g @nx/react:library` (four layers), trimmed to the repository conventions and tags (`scope:admin`, `domain:reports`):

```text
libs/admin/reports/
├── model/src/entities/{sales-month,sales-by-month,sales-deviations,name-links}.ts
├── model/src/mappers/{texts,deviations,charts,uploads}/   formats, overview summary, deviation texts and tab totals, chart data, upload texts
├── model/src/validators/threshold-rules.ts     5–300 %, as the backend validator
├── model/src/entities/sales-upload.ts, model/src/mappers/upload-status.ts   queued file, its state text, «finished since»
├── data-access/src/api/reports.api.ts          reads and links through apiClient
├── data-access/src/api/sales-uploads.api.ts    upload (formDataBody, 202) and the uploads list (R-10)
├── data-access/src/contracts/reports.contract.ts
├── data-access/src/validators/reports.schemas.ts   zod shapes of the answers
├── data-access/src/mappers/reports.mapper.ts   answers → model, filters → query
├── ui/src/tables/{sales-by-month-table,sales-cell,deviation-table,name-links-table,product-name-cell}.tsx
├── ui/src/forms/sales-upload-card.tsx
├── ui/src/details/uploads/sales/   (since 003 R-36: month table, turnover chart, upload note)
├── ui/src/details/overview/{overview-figures,overview-summary-list,drivers-list,lost-buyers-list,new-buyers-list}.tsx   «Огляд» blocks (R-12)
├── ui/src/details/deviations/{deviation-tabs,deviation-tab-card,deviation-item-view,deviation-parts-list}.tsx   cards and the panel «Графік» (R-13)
├── ui/src/components/charts/{year-sales-chart,overview-turnover-chart,sales-sparkline,deviation-chart,chart-colors}   charts in theme colors (R-8, R-11, R-14)
├── ui/src/components/motion/{appear,live-point,report-motion}   motion (R-15)
├── ui/src/panels/link-name-panel.tsx
└── feature/src/
    ├── pages/{sales-overview,sales-uploads,sales-by-month,sales-deviations,name-links}-page.tsx
    ├── hooks/sales/{use-sales-by-month,use-sales-deviations,use-report-params,use-delayed-value}.ts
    ├── hooks/overview/use-sales-overview.ts
    ├── hooks/uploads/{use-sales-upload,use-sales-uploads}.ts
    ├── hooks/links/{use-name-links,use-link-name}.ts
    ├── components/sales-data/{sales-uploads-view,sales-filters,name-links-filters}.tsx
    ├── components/period/{month-picker,base-select}.tsx
    ├── components/deviations/{deviation-filters,deviation-column,deviation-rules,deviation-chart-panel}.tsx
    ├── components/overview/{overview-trend,overview-drivers,overview-buyers}.tsx
    ├── errors/report-error-message.ts
    ├── model/link-search.ts
    └── reports.routes.tsx, reports.paths.ts
libs/admin/core/auth/src/session/session-user.ts          + canViewReports
libs/admin/core/shell/src/navigation/blocks/               menu blocks split in two files (the menu file passed 150 lines)
apps/admin/src/app/router/app-router.tsx                   + RequireRole canViewReports → reportsRoutes
libs/admin/work/model/src/entities/work-activity-labels.ts + Reports: «Звіти»
```

**Contract.** `npm run contracts:sync -- --ref feat/admin-sales-analysis-reports` from the KedrStore PR branch; after the backend merges, `npm run contracts:sync` from `master` gives the same document (merge the backend first).

## Evidence

- Tests: `admin-reports-model` 12, `admin-reports-data-access` 7, `admin-reports-ui` 12, `admin-reports-feature` 15, `admin-core-shell` 21, `admin-core-auth` 19 pass; lint and typecheck of these and of `admin` pass.
- `npm run architecture:structure` (no new deviations) and `npm run architecture:boundaries` pass.
- Card: [sales reports](../../../../features/admin/reports.md); contract: [admin sales reports](../../../../contracts/reports/admin-sales-reports.md); final audit: [code-audit/audit.md](code-audit/audit.md).
