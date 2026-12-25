# Admin «Ролі та доступ»

**Status:** implemented. Route: `/roles`, menu «Система» → «Ролі та доступ», opened with `system.roles:view`; create and change with `system.roles:edit`, delete with `system.roles:delete`. Backend: KedrStore Identity, operations `getStaffRoles`, `getPermissionCatalog`, `createStaffRole`, `updateStaffRole`, `deleteStaffRole`. SDD: [002 role permissions](../../specs/admin/users/002-role-permissions/README.md), [003 SEO administrator](../../specs/admin/users/003-seo-administrator/README.md).

- The [page](../../../libs/admin/roles/feature/src/pages/roles-page.tsx) shows one Data Grid: role and description, «Доступ» ([roleAccessSummary](../../../libs/admin/roles/model/src/mappers/access-summary.ts): «Усе» for «SEO-адмін», «Усе, крім змін SEO» for a role with every other right, the menu blocks the role views, or «—»), «Користувачів», eye and pencil. A role that opens no section is marked in red with the reason.
- The eye opens the [view panel](../../../libs/admin/roles/ui/src/panels/role-view-panel.tsx): description, users, the [rights table](../../../libs/admin/roles/ui/src/components/permission-matrix.tsx) read-only with a summary per block, [special actions](../../../libs/admin/roles/ui/src/components/special-actions.tsx), «Редагувати». «Адміністратор» and «SEO-адмін» are locked and only explained ([lockedRoleNote](../../../libs/admin/roles/model/src/mappers/access-summary.ts)). Only «SEO-адмін» changes SEO: the rights table and the special actions come from the backend catalog, which does not offer SEO edits to other roles.
- The pencil opens the [edit panel](../../../libs/admin/roles/ui/src/panels/role-edit-panel.tsx): title, description, the rights table with a checkbox per action and per block ([permission-set](../../../libs/admin/roles/model/src/mappers/permission-set.ts) keeps edit with view and delete with edit), special actions, «Видалити роль», «Скасувати», «Зберегти». The whole set is sent with the row version; a stale version answers 409.
- «Створити роль» opens the [create panel](../../../libs/admin/roles/ui/src/panels/create-role-panel.tsx) with «Почати з прав ролі»; the new role then opens in the edit panel.
- The [delete dialog](../../../libs/admin/roles/ui/src/panels/delete-role-dialog.tsx) asks for a replacement role when the role has users (never a locked role).
- [useRolePanel](../../../libs/admin/roles/feature/src/hooks/use-role-panel.ts) holds the open panel and one pending lock for create, save, and delete; [role-error-message](../../../libs/admin/roles/feature/src/errors/role-error-message.ts) words the errors. A save or delete also reloads «Користувачі» (tags `StaffRoles`, `StaffAccounts`).
- The menu, routes and the admin root follow the permissions of the session: see [session and shell](session.md).

## Architecture

```mermaid
flowchart LR
    App[AppRouter] -->|guardSection system.roles: RequireSection gives edit and delete| Routes[rolesRoutes]
    Routes --> Page[RolesPage]
    Page --> Hook[useRolePanel]
    Page --> Grid[RolesDataGrid]
    Page --> Panels[RolePanels]
    Panels --> View[RoleViewPanel] & Edit[RoleEditPanel] & Create[CreateRolePanel] & Delete[DeleteRoleDialog]
    Edit --> Matrix[PermissionMatrix + SpecialActions]
    Hook --> Api[roles data-access]
    Page --> Api
    Api -->|/api/admin/roles, /catalog| Backend[KedrStore Identity]
```

## Code structure

```text
libs/admin/roles/
├── model/src/entities/                      # StaffRole, RoleDraft, NewRoleInput; permission catalog types
├── model/src/mappers/                       # permission-set (closed set), access-summary
├── model/src/validators/role-form-rules.ts  # title 2–60, description up to 200
├── data-access/src/api/admin-roles.api.ts   # roles, catalog, create, update, delete
├── data-access/src/{contracts,validators,mappers}/
├── ui/src/components/                       # permission matrix, group rows, special actions
├── ui/src/panels/                           # view, edit, create panels, delete dialog
├── ui/src/tables/                           # grid and columns
├── ui/src/hooks/use-role-form.ts            # edit form state and check
└── feature/src/
    ├── roles.routes.tsx
    ├── pages/roles-page.tsx
    ├── components/role-panels.tsx           # which panel is open
    ├── hooks/use-role-panel.ts              # open mode, create, save, delete with a pending lock
    └── errors/role-error-message.ts
```

## Tests

- `npx nx run admin-roles-model:vite:test -- --run` — closed permission set, block toggle, summaries, form rules.
- `npx nx run admin-roles-data-access:vite:test -- --run` — mapping, unknown action refused, save bodies.
- `npx nx run admin-roles-ui:vite:test -- --run` — rights table, delete dialog, grid flags, form hook.
- `npx nx run admin-roles-feature:vite:test -- --run` — create opens the rights table, save with the version, read-only role, error sentences.
