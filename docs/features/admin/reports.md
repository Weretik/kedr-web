# Admin «Звіти»: sales analysis

**Status:** implemented. Menu block «Звіти» (`reports.sales:view`: menu items and `guardSection('reports.sales')`). Routes: `/reports/sales-by-month`, `/reports/sales-deviations`, `/reports/sales-uploads`, `/reports/name-links`. Backend: KedrStore Reports module, contract [admin sales reports](../../contracts/reports/admin-sales-reports.md). SDD: [001 sales analysis](../../specs/admin/reports/001-sales-analysis/README.md).

- «Завантаження продажів»: one .xlsx of the 1C report «Покупатель - Товар»: the whole «Sale Kedr» Google sheet (Файл → Завантажити → .xlsx) or one month. Every non-empty tab is a month, taken from its row «За период с … по …»; uploading a month again replaces it. The file is read in the background (the whole year in one request was too heavy): «Завантажити» answers «Файл прийнято», and «Останні завантаження» shows each file «У черзі» / «Обробляється» / stored / the reason it was refused, asking again every 15 s while one waits. The newest stored file lists each month (period, replaced or loaded, lines) and says in total how many lines, buyers and products were stored and how many names are still unlinked, with a link to «Звʼязки назв». Rows 1C writes without a sale («.») are left out; rows that cannot be read are counted and listed. Below, the stored months, newest first; a month still running is marked «Місяць ще не повний». At the bottom, «Завантаження зі скрипту (PowerShell)»: make, replace or revoke the key a script on the owner's computer uploads with (`POST /api/reports/sales/months`, header `X-Reports-Key`, then `GET /api/reports/sales/uploads/{id}` until the file is finished); the key is shown once.
- «Продажі по місяцях»: a chart «Оборот по місяцях» of every filtered product, one per currency, then a row per product with a small «Динаміка, шт.» line, quantity over turnover in every stored month and «Разом». Filters: part of the product name and one buyer. Turnover is shown per currency, never added across currencies. A product name not linked to an admin product says «Не звʼязано з товаром».
- «Провисання та понаднормові продажі»: month (newest by default), threshold in percent (default 30, 5–300) and «Кількість / Оборот». «Зазвичай» is the average of up to 12 other stored months nearest to the chosen one (before or after), so January is compared too; a month still running is compared with the same share of days. The page explains each term in plain words with the threshold. Charts use the admin theme colors. Three sections: «Провисання», «Понаднормові продажі», «Рідкісні товари» (sold in fewer than half of the months, not compared with the threshold). Columns «Зазвичай», «Цього місяця», «Різниця», «%», «Місяців з продажами».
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
├── ui/src/details/sales-months-list.tsx
├── ui/src/panels/link-name-panel.tsx
└── feature/src/                        # reportsRoutes, reportsPaths, four pages, their hooks and filters
libs/admin/core/auth/src/session/session-user.ts       # canViewReports
libs/admin/core/shell/src/navigation/blocks/staff-blocks.tsx  # block «Звіти»
apps/admin/src/app/router/app-router.tsx               # RequireRole canViewReports
```

## Tests

- `npx nx run admin-reports-model:vite:test -- --run` — formats and the threshold rule.
- `npx nx run admin-reports-data-access:vite:test -- --run` — upload form, deviation query, link request, mapping.
- `npx nx run admin-reports-ui:vite:test -- --run` — tables, upload card, months list, link panel.
- `npx nx run admin-reports-feature:vite:test -- --run` — the four pages, error texts, delayed search, link search.
- `npx nx run admin-core-shell:vite:test -- --run` — the «Звіти» block only with `reports.sales:view`.
