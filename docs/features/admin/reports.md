# Admin «Звіти»: sales analysis

**Status:** implemented. Menu block «Звіти» (`reports.sales:view`: menu items and `guardSection('reports.sales')`). Routes: `/reports/overview`, `/reports/sales-by-month`, `/reports/sales-deviations`, `/reports/sales-uploads`, `/reports/name-links`. Backend: KedrStore Reports module, contract [admin sales reports](../../contracts/reports/admin-sales-reports.md). SDD: [001 sales analysis](../../specs/admin/reports/001-sales-analysis/README.md).

- Turnover is in dollars only: hryvnia sales are not counted anywhere in «Звіти» (owner 2026-12-16).
- «Огляд продажів»: month with arrows and «Порівнювати з» (Звичайним місяцем / Минулим роком); оборот $, покупців, товарів, середній чек $ with the change; «Оборот по місяцях, $» (this year, last year, «зазвичай») beside «Головне за місяць»; «Хто дав ріст і хто падіння» (Товари / Покупці); «Перестали брати» and «Нові цього місяця».
- «Завантаження продажів»: one .xlsx of the 1C report «Покупатель - Товар»: the whole «Sale Kedr» Google sheet (Файл → Завантажити → .xlsx) or one month. Every non-empty tab is a month, taken from its row «За период с … по …»; uploading a month again replaces it. The file is read in the background (the whole year in one request was too heavy): «Завантажити» answers «Файл прийнято», and «Останні завантаження» shows each file «У черзі» / «Обробляється» / stored / the reason it was refused, asking again every 15 s while one waits. The newest stored file lists each month (period, replaced or loaded, lines) and says in total how many lines, buyers and products were stored and how many names are still unlinked, with a link to «Звʼязки назв». Rows 1C writes without a sale («.») are left out; rows that cannot be read are counted and listed. Below, the stored months, newest first; a month still running is marked «Місяць ще не повний».
- «Продажі по місяцях»: filters «Рік», «Показувати» (Оборот, $ / Кількість), product and buyer in one row; bars of the chosen year next to last year (running month pale); a row per product with a «Динаміка» line, one dollar or piece number per month of the year and «Разом» for the year; admin-style pagination. Dollars only. A product name not linked to an admin product says «Не звʼязано з товаром».
- «Провисання та понаднорма»: month with arrows, «Порівнювати з» (Звичайним місяцем / Минулим роком), «Оборот, $ / Кількість» (default «Оборот»), threshold (default 30, 5–300), all kept in the address. «Зазвичай» is the average of up to 12 other stored months nearest to the chosen one, or the same month last year; a month still running is compared with the same share of days. Three cards «Провисання / Понаднорма / Рідкісні» with money and «N позицій», the chosen one outlined in green; «Товари» and «Покупці» side by side, 10 rows each and «Показати всі». «Графік» opens the right panel: a sentence, three numbers, the month bars with the «зазвичай» line, who took less or more, links to the catalog card and to all sales of the product. The page explains each term in plain words.
- Motion: blocks fade in once; the running month breathes or pulses on the charts; nothing moves with reduced motion.
- «Звʼязки назв»: tabs «Товари» and «Покупці», «Лише не звʼязані» on by default, a name search. The pencil opens the right panel: the search starts from the name without its unit «(шт.)», pick the admin product or client and «Зберегти»; the link is remembered for later uploads. A buyer missing from the admin because 1C does not send it can be marked «Немає на сайті»; the row reads «Немає на сайті — 1С не передає» and links itself after an upload once 1C sends the client.

## Code structure

```text
libs/admin/reports/
├── model/src/entities/                 # month, sales by month, deviations, name links
├── model/src/mappers/                  # formats, deviation texts
├── model/src/validators/threshold-rules.ts
├── data-access/src/api/reports.api.ts  # the eight report operations, tags SalesReports and SalesNameLinks
├── data-access/src/{contracts,validators,mappers}/
├── ui/src/tables/                      # sales by month, deviation table, name links, product name cell
├── ui/src/forms/sales-upload-card.tsx
├── ui/src/details/{uploads,overview,deviations}/   # months and uploads, «Огляд» blocks, cards and the panel «Графік»
├── ui/src/components/                 # charts/ in theme colors, motion/ (appear, live point)
├── ui/src/panels/link-name-panel.tsx
└── feature/src/                        # reportsRoutes, reportsPaths, five pages, their hooks (address state in use-report-params) and blocks
libs/admin/core/auth/src/session/session-user.ts       # canViewReports
libs/admin/core/shell/src/navigation/blocks/staff-blocks.tsx  # block «Звіти»
apps/admin/src/app/router/app-router.tsx               # RequireRole canViewReports
```

## Tests

- `npx nx run admin-reports-model:vite:test -- --run` — formats and the threshold rule.
- `npx nx run admin-reports-data-access:vite:test -- --run` — upload form, deviation query, link request, mapping.
- `npx nx run admin-reports-ui:vite:test -- --run` — tables, upload card, months list, link panel.
- `npx nx run admin-reports-feature:vite:test -- --run` — the five pages, error texts, delayed search, link search.
- `npx nx run admin-core-shell:vite:test -- --run` — the «Звіти» block only with `reports.sales:view`.
