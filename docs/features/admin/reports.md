# Admin «Звіти»: sales analysis

**Status:** implemented. Menu block «Звіти» (`reports.sales:view`: menu items and `guardSection('reports.sales')`). Routes: `/reports/overview`, `/reports/sales-by-month`, `/reports/sales-deviations`, `/reports/sales-uploads`, `/reports/name-links`, `/reports/abc`, `/reports/seasonality`, `/reports/buyer-suggestions`. Backend: KedrStore Reports module, contract [admin sales reports](../../contracts/reports/admin-sales-reports.md). SDD: [001 sales analysis](../../specs/admin/reports/001-sales-analysis/README.md), [002 sales insights](../../specs/admin/reports/002-sales-insights/README.md).

- Turnover is in dollars only: hryvnia sales are not counted anywhere in «Звіти» (owner 2026-12-16).
- «Огляд продажів»: month with arrows and «Порівнювати з» (Звичайним місяцем / Минулим роком); оборот $, покупців, товарів, середній чек $ with the change; «Оборот по місяцях, $» (this year, last year, «зазвичай») beside «Головне за місяць»; «Хто дав ріст і хто падіння» (Товари / Покупці); «Перестали брати» and «Нові цього місяця».
- «Завантаження продажів»: one .xlsx of the 1C report «Покупатель - Товар»: the whole «Sale Kedr» Google sheet (Файл → Завантажити → .xlsx) or one month. Every non-empty tab is a month, taken from its row «За период с … по …»; uploading a month again replaces it. The file is read in the background (the whole year in one request was too heavy): «Завантажити» answers «Файл прийнято», and «Останні завантаження» shows each file «У черзі» / «Обробляється» / stored / the reason it was refused, asking again every 15 s while one waits. The newest stored file lists each month (period, replaced or loaded, lines) and says in total how many lines, buyers and products were stored and how many names are still unlinked, with a link to «Звʼязки назв». Rows 1C writes without a sale («.») are left out; rows that cannot be read are counted and listed. Below, the stored months, newest first; a month still running is marked «Місяць ще не повний».
- «Продажі по місяцях»: filters «Рік», «Показувати» (Оборот, $ / Кількість), product and buyer in one row; bars of the chosen year next to last year (running month pale); a row per product with a «Динаміка» line, one dollar or piece number per month of the year and «Разом» for the year; admin-style pagination. Dollars only. A product name not linked to an admin product says «Не звʼязано з товаром».
- «Провисання та понаднорма»: month with arrows, «Порівнювати з» (Звичайним місяцем / Минулим роком), «Оборот, $ / Кількість» (default «Оборот»), threshold (default 30, 5–300), all kept in the address. «Зазвичай» is the average of up to 12 other stored months nearest to the chosen one, or the same month last year; a month still running is compared with the same share of days. Three cards «Провисання / Понаднорма / Рідкісні» with money and «N позицій», the chosen one outlined in green; «Товари» and «Покупці» side by side, 10 rows each and «Показати всі». «Графік» opens the right panel: a sentence, three numbers, the month bars with the «зазвичай» line, who took less or more, links to the catalog card and to all sales of the product. The page explains each term in plain words.
- «ABC і великі покупці» (`/reports/abc`): the period (`period`, `year`, `month`, `from`, `to` in the address; January to the newest whole month by default), «Товари / Покупці» and the class in the address, search. Cards A «Головні» / B «Середні» / C «Майже без продажів» with the share, dollars and count, the chosen one filters the table; «Хто робить оборот» (bars by class, the cumulative line, dashed 80 % and 95 %); for buyers «Залежність від великих покупців» (donut top 10 / next 40 / rest, «торік N %» in the warning color when the share grew, the top 5). The table: #, name, class, «Оборот, $», «Частка», «Накопичено», «Торік» only when the class changed («B → A»), «Графік» (the deviation panel for the last month of the period); admin pagination.
- «Сезонність» (`/reports/seasonality`): no period, «Дані: 2025 + 2026» as text; «Сезонні / Усі товари» (`view=all`) and search; the green banner «Скоро сезон — закупити до <місяць>» with pills «пік бер–кві · +48 %» and «Ще N»; «Загальний сезон» (12 bars against the average month); the heat table (strong month green with «+N %», above the mean pale green, weak grey), «Пік», «Закупити» (warning color for the soon products). With fewer than 12 whole months one line asks to upload a whole year.
- «Що запропонувати» (`/reports/buyer-suggestions`): the buyer picker (`buyer` key in the address), nothing is asked without a buyer («Виберіть покупця.»); four figures «Бере на місяць», «Товарів бере», «Схожих покупців», «Можна додати ≈ N $ / міс.»; «Беруть схожі, а він ні» (bar «N з M», «Зазвичай на місяць», 6 rows and «Показати всі N») beside «Перестав брати» («Востаннє» red, «Брав на місяць»). A buyer without purchases in 12 months gets «Цей покупець не купував за останні 12 місяців.».
- Motion: blocks fade in once; the running month breathes or pulses on the charts; nothing moves with reduced motion.
- «Звʼязки назв»: tabs «Товари» and «Покупці», «Лише не звʼязані» on by default, a name search. The pencil opens the right panel: the search starts from the name without its unit «(шт.)», pick the admin product or client and «Зберегти»; the link is remembered for later uploads. A buyer missing from the admin because 1C does not send it can be marked «Немає на сайті»; the row reads «Немає на сайті — 1С не передає» and links itself after an upload once 1C sends the client.

## Code structure

```text
libs/admin/reports/
├── model/src/entities/{sales,insights}/        # month, sales by month, deviations, name links; abc, seasonality, suggestions
├── model/src/mappers/                          # formats, deviation texts, charts; abc/ (classes, pareto, concentration), season/ (heat, labels)
├── model/src/validators/threshold-rules.ts
├── data-access/src/api/sales/                  # reports.api.ts (tags SalesReports and SalesNameLinks), sales uploads
├── data-access/src/api/insights/               # use-sales-abc-query, use-seasonality-query, use-buyer-suggestions-query
├── data-access/src/{contracts,validators/{sales,insights},mappers/{sales,insights}}/
├── ui/src/tables/                              # sales by month, deviation table, name links, product name cell
├── ui/src/forms/sales-upload-card.tsx
├── ui/src/details/{uploads,overview,deviations}/   # months and uploads, «Огляд» blocks, cards and the panel «Графік»
├── ui/src/details/insights/{abc-classes,abc-charts,seasonality,suggestions}/  # blocks of the insight pages
├── ui/src/components/                          # charts/ in theme colors, motion/ (appear, live point)
├── ui/src/panels/link-name-panel.tsx
└── feature/src/                                # reportsRoutes, reportsPaths, pages/{sales,insights}/, hooks (address state in use-report-params, use-address-value), blocks
libs/admin/core/auth/src/session/session-user.ts       # canViewReports
libs/admin/core/shell/src/navigation/blocks/staff-blocks.tsx  # block «Звіти»
apps/admin/src/app/router/app-router.tsx               # RequireRole canViewReports
```

## Tests

- `npx nx run admin-reports-model:vite:test -- --run` — formats, the threshold rule, abc classes and pareto, season heat and labels.
- `npx nx run admin-reports-data-access:vite:test -- --run` — upload form, deviation query, link request, mapping, abc / seasonality / suggestions queries.
- `npx nx run admin-reports-ui:vite:test -- --run` — tables, upload card, months list, link panel, abc, seasonality and suggestions blocks.
- `npx nx run admin-reports-feature:vite:test -- --run` — the pages (ABC, seasonality and suggestions: SC-13…SC-15), error texts, delayed search, link search, the abc period.
- `npx nx run admin-core-shell:vite:test -- --run` — the «Звіти» block only with `reports.sales:view`.
