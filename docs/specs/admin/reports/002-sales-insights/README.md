# 002 — «Звіти»: sales insights over two years

- **Client:** React Admin (`apps/admin`), domain `reports` (`libs/admin/reports/*`)
- **Backend:** KedrStore spec `reports/002-sales-insights` (rules R-17…R-21, shared rules I-1…I-6; contract source of truth)
- **Status:** Accepted by the owner 2026-12-17 («внедряй новый функционал по правилам и скиллам»); concept pictures approved in the project thread (period rules, «Огляд» with «Рік до року», ABC, «Нові й втрачені», «Сезонність», «Що запропонувати»)
- **Branch:** `feat/sales-insights-reports` (same name in KedrStore)

## Goal and scope

Given two years of sales are uploaded, the owner opens «Звіти» and, without confusing a month with a year, sees what grew or fell against last year, who makes the turnover, which buyers came and went, when products sell best and what else to offer a buyer.

**Out of scope:** changing the existing month view of «Огляд», «Продажі по місяцях», «Провисання» (besides links and the period bar on the new pages), categories, hryvnia anywhere (owner rule: dollars only).

## Rules

- **R-17 Menu.** The «Звіти» block gets two small captions: **«Аналіз»** — «Огляд продажів», «Продажі по місяцях», «Провисання та понаднорма», «Нові й втрачені», «ABC і великі покупці», «Сезонність», «Що запропонувати»; **«Дані»** — «Завантаження продажів», «Звʼязки назв» (owner 2026-12-17: likes the split). Every item needs `reports.sales:view`. No «нове» badges in the real menu.
- **R-18 Period bar (one component, same place on every period page).** A switch «За місяць | За рік», then for a month «Місяць» + «Рік», for a year «Рік» + «Місяці» (from–to, default January to the newest whole month of that year); a running month is listed as «<місяць> (неповний)». Beside it a green plate says in words what is compared: «Листопад 2026 · проти листопада 2025» / «Січень – листопад 2026 · проти січня – листопада 2025». The period lives in the address (`period=month|year`, `year`, `month`, `from`, `to`) and every «Усі →» link between pages carries it, so the next page opens for the same month or year. Every block title names its period («Нові за листопад», «Нові за 2026»). Without last year the plate says «минулого року ще немає» and the comparison blocks ask to upload it.
- **R-19 «Огляд продажів» with «Рік до року».** A switch next to the title: «За місяць» (the existing page, unchanged except: its lists «Перестали брати» and «Нові цього місяця» get «Усі →» to «Нові й втрачені» for that month) and «Рік до року» (`view=year` in the address; backend R-17): four cards «Оборот <period>» (with % to last year and last year's sum small), «Виросли», «Впали», «Нові цього року» — each with its count chip; the chosen card (outlined green) filters the table; two cards side by side «Найбільше виросли, $» (green bars) and «Найбільше впали, $» (red bars), 8 rows each; the table «<group>: N товарів» with the switch «Товари | Покупці», search, a small paired-bar chart per row (last year grey, this year green), «2025, $», «2026, $», «Різниця, $» (red/green), «Різниця» % chip and «Графік» (the existing deviation panel for the newest month of the period).
- **R-20 «Нові й втрачені» (`/reports/buyer-flow`, under «Провисання та понаднорма»).** Period bar + «Втрачений, якщо не бере» (2–12 місяців, default 3); four cards «Нові», «Повернулися», «Втрачені», «Постійні» (count chip, dollars; «Постійні» shows the share of turnover); a chart «Прийшли і пішли по місяцях» (new up in green, lost down in red, a running month pale); the table of the chosen card with «Остання покупка» (red chip for lost), «Брав за рік до, $», «Місяців з покупками», «Брав найбільше», «Графік» (the deviation panel for the buyer).
- **R-21 «ABC і великі покупці» (`/reports/abc`).** Period bar + «Товари | Покупці» + search; three cards A «Головні» (80 % обороту), B «Середні» (15 %), C «Майже без продажів» (5 %); «Хто робить оборот» — Pareto chart (bars per row colored by class, the cumulative line, dashed 80 % and 95 %); for buyers the card «Залежність від великих покупців» (donut top-10 / next 40 / rest, chip «торік N %» in warning color when the share grew, the top-5 list with bars); the table of the chosen class: #, name, class square, «Оборот, $», «Частка» bar, «Накопичено», «Торік» (only a change shows, as «B → A»), «Графік».
- **R-22 «Сезонність» (`/reports/seasonality`).** No period bar (always every whole month, «Дані: 2025 + 2026» as plain text); switch «Сезонні | Усі товари», search; the green banner «Скоро сезон — закупити до <місяць>» with the `soon` products as pills («пік бер–кві · +48 %») and «Ще N»; «Загальний сезон: оборот місяця проти середнього» (12 bars, green ≥ +10 %, pale green above average, grey below, dashed average line); the table: name, 12 heat cells (strong = green with «+N%», above = pale green, weak = light grey), «Пік», «Закупити» chip. Not enough data: one line asking to upload a whole year.
- **R-23 «Що запропонувати» (`/reports/buyer-suggestions`).** Buyer picker (the existing buyer search, `buyer` in the address); four figures «Бере на місяць», «Товарів бере», «Схожих покупців», «Можна додати ≈ N $ / міс.» (green); two cards side by side: «Беруть схожі, а він ні» (name + code, bar «N з M», «Зазвичай на місяць»; 6 rows + «Показати всі N», no inner scroll) and «Перестав брати» (name, «Востаннє» red chip, «Брав на місяць»). Without a buyer: a short line «Виберіть покупця». The buyer row of «Провисання» and «Нові й втрачені» may link here.
- **R-24 Common.** Dollars only, whole dollars with a narrow space («12 340 $»); red/green only where meaning is bad/good; no inner scroll, no height limits; admin `TablePagination` (25/50/100, Ukrainian labels); light motion as in 001 R-15 (`Appear` rise-in once, x-charts grow on first draw; nothing moves forever except a running month); charts take colors from `useChartColors`; loading skeletons and the error `Alert` with «Повторити» like the other pages; no «all OK» badges.

## Scenarios

| ID | Scenario |
| --- | --- |
| **SC-9** | Menu shows «Аналіз» and «Дані» captions with the 7 + 2 items in order; a user without `reports.sales:view` sees none. |
| **SC-10** | Period bar: switching to «За рік» sets `period=year&year=2026&from=2026-01-01&to=<newest whole>`; the plate text names both periods; «Усі →» keeps the period. |
| **SC-11** | «Огляд» «Рік до року» asks `year-over-year` with the period, `subject=products`, `group=growth`; clicking «Впали» asks `group=decline`; «Покупці» asks `subject=buyers`. |
| **SC-12** | «Нові й втрачені» asks `buyer-flow` with `lostAfter=3`, `group=lost` by default; changing «Втрачений, якщо не бере» refetches. |
| **SC-13** | «ABC» asks `abc` with `class=A`; «Покупці» shows the concentration card; «Товари» hides it. |
| **SC-14** | «Сезонність» shows the soon banner and the heat table; `enoughData=false` shows the upload hint. |
| **SC-15** | «Що запропонувати» without `buyer` asks nothing; choosing a buyer asks `buyer-suggestions?buyer=<key>`; a 404 shows its text. |

## Design (file-role map)

| Layer | Files |
| --- | --- |
| data-access | `api/insights/` — one query hook per endpoint (`use-year-over-year-query`, `use-buyer-flow-query`, `use-sales-abc-query`, `use-seasonality-query`, `use-buyer-suggestions-query`) through the typed `apiClient` + `apiCall`; mappers in `mappers/insights/`; params validators in `validators/` |
| model | `entities/insights/` (view models), `mappers/period/` (period ↔ address, plate text, month labels «(неповний)»), `mappers/insights/` (bar/heat colors, peak labels, pareto points); each with a spec |
| ui | `components/period/` (`PeriodBar`, `PeriodPlate`), `details/insights/<page>/` presentational blocks (cards, charts, tables), all ≤ 150 lines |
| feature | `pages/` new pages `buyer-flow-page`, `sales-abc-page`, `seasonality-page`, `buyer-suggestions-page`; `components/overview/year/` for the «Рік до року» view; `hooks/insights/` one controller hook per page; `reports.paths.ts` and `reports.routes.tsx` new routes |
| shell | `libs/admin/core/shell` navigation: captions inside a group («Аналіз», «Дані») |

**As built for R-21…R-23 (2026-12-17):** a folder holds files or subfolders, never both, so the existing files moved into `sales/` subfolders (`data-access/src/{api,mappers,validators}/sales/`, `model/src/entities/sales/`, `feature/src/pages/sales/`) next to the new `insights/` ones. Model mappers of these pages are `mappers/abc/` (classes, pareto, concentration) and `mappers/season/` (heat, labels); feature hooks are `hooks/abc/` (`use-abc-period` — temporary until `PeriodBar`, `use-sales-abc`) and `hooks/insights/` (`use-seasonality`, `use-buyer-suggestions`, `use-address-value`); page blocks are `components/abc/`, `components/seasonality/`; the buyer picker of «Продажі по місяцях» became `components/sales-data/buyer-picker.tsx`; ui blocks are `details/insights/{abc-classes,abc-charts,seasonality,suggestions}/`. The panel «Графік» of an ABC row is the deviation panel for the last month of the period, compared with the usual month.

Folders keep at most six production files; anything bigger is split by meaning before it grows (AGENTS.md file size rule).

## Tests (written first)

Vitest specs next to each model mapper and controller hook; page specs for SC-9…SC-15 with mocked data-access, as the 001 specs do (x-charts mocked). Run: `npx nx run admin-reports-feature:vite:test -- --run` (and the other touched projects), lint, typecheck, `npm run architecture:structure`, `npm run docs:check`.
