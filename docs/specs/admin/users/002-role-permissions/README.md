# 002 — «Ролі та доступ» and the menu by permissions

- **Application:** Admin React (`apps/admin`)
- **Status:** Implemented 2026-12-16 (branch `feat/role-permissions-admin`), stage 2 of 3
- **Backend:** KedrStore spec `identity/003-role-permissions` (`/api/admin/roles`, `permissions` and `roleTitle` in `session/me`, ADR-0020)
- **Source:** owner request in the project thread of 2026-12-16; concept boards approved («давай внедряй годиться»)

## Goal and scope

An administrator creates, renames and deletes staff roles and ticks for each admin section «Перегляд», «Редагування», «Видалення», plus special actions. The admin shows every user only the menu items and pages their role may view, and «Користувачі» gives any role.

**Out of scope (stage 3):** hiding edit and delete buttons inside every page by permission (today only catalog, price types, media, roles and the work assignees use permissions), and the mobile app sign-in by `extra.mobile-app`.

## Product rules

- **R-001.** The session keeps the role keys, the permission codes and the role title from `GET /api/auth/session/me`. A user without any permission sees «Немає доступу».
- **R-002.** A menu item shows only when the user has its `<section>:view` code; an empty block is hidden. «Огляд» needs `overview:view`.
- **R-003.** Every route group opens only with the `view` code of its section (orders: `sales.orders` or `sales.history`); otherwise «Немає доступу» inside the layout. The admin root opens the first menu page the role may view; with none, it says so.
- **R-004.** «Система → Ролі та доступ» (`/roles`, `system.roles:view`) lists roles with «Роль» and description, «Доступ» (the menu blocks the role views, «Усе», or «—»), «Користувачів», and the eye and pencil. A role that opens no section is marked in red with the reason.
- **R-005.** The eye opens the right panel read-only: description, users, the rights table by menu block with a summary per block, the special actions, and «Редагувати». «Адміністратор» is locked: no pencil, no «Редагувати», an explanation instead of the table.
- **R-006.** The edit panel (`system.roles:edit`) changes title (2–60), description (up to 200), and the rights: ticking «Видалення» ticks «Редагування» and «Перегляд», unticking «Перегляд» clears the section; the block checkbox ticks every action of its sections; «—» where a section has no such action. One «Зберегти» sends the whole set with the row version.
- **R-007.** «Створити роль» (`system.roles:edit`) asks for title, description and «Почати з прав ролі» (empty or a role's rights); after «Створити» the edit panel of the new role opens.
- **R-008.** «Видалити роль» (`system.roles:delete`) asks in a dialog; a role with users needs a replacement role (never «Адміністратор»), a role without users is deleted at once.
- **R-009.** Server answers in Ukrainian: 409 shows the server text (title taken) or «Роль щойно змінив хтось інший»; 403, 404 and other errors get their own sentence.
- **R-010.** «Користувачі» lists each account's role title and offers every role from `GET /api/admin/roles` to create, give access, or change a role. The header shows the role title from the session.
- **R-011.** «Мої задачі» offers other people as assignees only with `system.work-report:edit` (the backend endpoint that gives tasks to others).

## Acceptance scenarios

| ID         | Scenario                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------- |
| **SC-001** | A role with only `catalog.products:view` sees «Каталог → Товари» and no «Огляд»; `/` opens `/catalog`.              |
| **SC-002** | The admin ticks «Видалення» of «Товари»: all three boxes are ticked; saving sends the three codes.                  |
| **SC-003** | The admin deletes «Склад» with two users and picks «Менеджер»; the users move, the list updates, a notice confirms. |
| **SC-004** | «Адміністратор» opens read-only with the explanation; it has no pencil.                                             |
| **SC-005** | «Користувачі» offers «Склад» in the role choice and shows «Склад» in the account's row.                             |

## File-role map

| Path                                                                                   | Responsibility                                                   |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `libs/admin/core/auth/src/session/session-user.ts`                                     | `SessionUser` with roles, permissions, role title                |
| `libs/admin/core/auth/src/session/permission-rules.ts`                                 | named rules over codes (catalog, price types, roles)             |
| `libs/admin/core/shell/src/navigation/blocks/*`                                        | menu items with their `permission` codes                         |
| `libs/admin/core/shell/src/navigation/menu/first-allowed-path.ts`, `home-redirect.tsx` | R-003 root redirect                                              |
| `apps/admin/src/app/router/section-guard.tsx`                                          | `guardSection`: R-003 per route group                            |
| `libs/admin/roles/model`                                                               | role and catalog types; permission set and summaries; form rules |
| `libs/admin/roles/data-access`                                                         | roles API, zod schemas, mappers                                  |
| `libs/admin/roles/ui`                                                                  | grid, rights table, special actions, panels, delete dialog       |
| `libs/admin/roles/feature`                                                             | page, panel controller, error sentences, routes                  |
| `libs/admin/users/*`                                                                   | role as any key with title; role options query                   |

## Verification

Focused Vitest runs of `admin-core-auth`, `admin-core-shell`, `admin-roles-*`, `admin-users-*`, `admin`; typecheck and lint of the touched projects; `architecture:structure`, `architecture:boundaries`, `docs:check`. Final audit: [code audit](code-audit/audit.md).

## Final audit (frontend-code-audit, 2026-12-16)

[Findings AF-1…AF-7](code-audit/audit.md): five fixed in this change, buttons inside other pages planned for stage 3, E2E accepted.
