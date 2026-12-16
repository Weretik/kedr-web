# Admin «Мої задачі» and «Звіт роботи»

**Status:** implemented. Routes: `/my-tasks` (menu «Робота» → «Мої задачі», `work.tasks:view`) and `/work-report` (menu «Система» → «Звіт роботи», `system.work-report:view`; it reads the staff list, and with `system.work-report:edit` «Мої задачі» offers other people as assignees). Backend: KedrStore Work module, contract [staff tasks and activity](../../contracts/openapi/openapi.json).

- «Мої задачі» is a board of three columns «План», «В роботі», «Готово». «Нова задача» and the edit icon open the right side panel (title up to 200, details up to 4000, «Виконати до» date, «Кроки» up to 30 lines with a tick each, «Видалити» on edit). A card shows «Поставлено» (when it was set), «Виконати до», the steps with ticks that save at once («Кроки 2 / 5»), and an overdue task gets a red edge and «Прострочено» (the server decides by the Kyiv day). Card buttons move a task at once: «Почати», «У план», «Повернути в роботу». «Готово» first opens a panel «Що зроблено» (required, up to 2000) that the administrator reads in the report. A task an administrator gave carries «Від адміністратора». For an administrator the new task panel also has «Для кого» (default: themselves), so the task can go straight into another person's «План». «Готово» keeps the last 30 days.
- Under the board «Що я змінив за 7 днів» lists the person's own admin changes by day. The backend records them itself after each successful change in the admin; repeats of the same change within 10 minutes merge into one line with a count.
- «Звіт роботи»: the administrator picks a person (from the users list) and a period (7 days, 30 days, or own dates up to 92 days) and sees «Виконано» with results, «Відкриті задачі» (with dates, steps, and «Прострочено»; the heading counts overdue ones) and «Зміни в адмінці» by day. «Дати задачу» opens the same panel with «Для кого» set to the person of the report; it can be changed to anyone.
- «Огляд» shows the card «Мої задачі» while the signed-in person has open tasks: orange with «У плані», «В роботі», and «Від адміністратора: N»; red with «Прострочено: N» once any task is overdue; the tiles and «Відкрити задачі» lead to `/my-tasks`. With no open tasks the card is hidden.

## Code structure

```text
libs/admin/work/
├── model/src/entities/                 # task, report, period, activity labels
├── model/src/mappers/                  # activity texts, Kyiv days, period, dates
├── model/src/validators/work-task-rules.ts
├── data-access/src/api/work.api.ts     # own tasks, own report, admin report and task
├── data-access/src/{contracts,validators,mappers}/
├── ui/src/components/                  # board, task card
├── ui/src/forms/                       # task panel, steps field, «Для кого», «Що зроблено» panel
├── ui/src/details/                     # activity by day, task summaries
└── feature/src/                        # createMyTasksRoutes, createWorkReportRoutes, MyTasksOverview, pages
apps/admin/src/app/slots/work/use-staff-members.ts  # staff list for the report and «Для кого»
apps/admin/src/app/router/app-router.tsx            # card on «Огляд»
```

## Tests

- `npx nx run admin-work-model:vite:test -- --run` — activity texts and grouping by Kyiv day.
- `npx nx run admin-work-data-access:vite:test -- --run` — response mapping.
- `npx nx run admin-work-ui:vite:test -- --run` — board columns and moves.
- `npx nx run admin-work-feature:vite:test -- --run` — new task, «Для кого» for an administrator, «Готово» with the result, the «Огляд» card.
- `npx nx run admin-core-shell:vite:test -- --run` — menu items by role.
