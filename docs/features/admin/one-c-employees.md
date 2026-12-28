# Admin «Співробітники 1С»

**Status:** implemented. Route: `/one-c-employees`, menu «Система» → «Співробітники 1С», right `system.one-c-employees:view`. Contract: [admin 1C employees](../../contracts/sales/admin-one-c-employees.md). Requirements: [SDD](../../specs/admin/warehouses/001-warehouses-stock-and-employees/README.md) R-006, R-007.

- The [page](../../../libs/admin/one-c-employees/feature/src/pages/one-c-employees-page.tsx) is a read-only copy of the 1C list: name, code, phone, email, with search in the browser. These are not admin users; those are in [«Користувачі»](users.md).
- The column «Користувач» is shown to a role with `system.users:edit`. [userCreation](../../../libs/admin/one-c-employees/model/src/mappers/user-creation.ts) decides between «Створити користувача», «Немає email», and «Вже є користувачем» (same email in any letter case).
- «Створити користувача» opens «Новий користувач» through the app slot [CreateUserPanel](../../../apps/admin/src/app/slots/one-c-employees/create-user-panel.tsx), filled in with the name and email. The administrator sets the role and password; the system sends no letter.
- The list is refreshed by the task «Співробітники з 1С» in [«Фонові задачі»](background-tasks.md).

## Architecture

```mermaid
flowchart LR
    App[AppRouter] -->|guardSection system.one-c-employees| Page[OneCEmployeesPage]
    Page --> Grid[EmployeesDataGrid]
    Page --> Api[one-c-employees data-access] -->|GET /api/admin/one-c-employees| Backend[KedrStore]
    Page -->|slot useUserEmails| Users[users data-access]
    Page -->|slot CreateUserPanel| Panel[StaffFromContactPanel]
```

## Code structure

```text
libs/admin/one-c-employees/
├── model/src/                                # OneCEmployee, search, userCreation
├── data-access/src/                          # list query, zod schema, mapper
├── ui/src/tables/                            # grid and columns
└── feature/src/
    ├── one-c-employees.routes.tsx            # /one-c-employees with app slots
    └── pages/one-c-employees-page.tsx        # list, search, create panel, notice
apps/admin/src/app/slots/one-c-employees/     # existing user emails, create panel
```

## Tests

- `npx nx run admin-one-c-employees-model:vite:test -- --run`
- `npx nx run admin-one-c-employees-data-access:vite:test -- --run`
- `npx nx run admin-one-c-employees-ui:vite:test -- --run`
- `npx nx run admin-one-c-employees-feature:vite:test -- --run`
