# 002 — «Ролі та доступ» and the menu by permissions

- **Application:** Admin React (`apps/admin`)
- **Status:** Implemented 2026-12-16: stage 2 (branch `feat/role-permissions-admin`) and stage 3, buttons inside pages (branch `feat/role-permissions-in-pages`)
- **Backend:** KedrStore spec `identity/003-role-permissions` (`/api/admin/roles`, `permissions` and `roleTitle` in `session/me`, ADR-0020)
- **Changed by:** [003 SEO administrator](../003-seo-administrator/README.md): a second locked role, and SEO edits leave every other role
- **Source:** owner request in the project thread of 2026-12-16; concept boards approved («давай внедряй годиться»)

## Goal and scope

An administrator creates, renames and deletes staff roles and ticks for each admin section «Перегляд», «Редагування», «Видалення», plus special actions. The admin shows every user only the menu items and pages their role may view, and «Користувачі» gives any role.

**Stage 3** (owner, 2026-12-16 «начианй етап 3»): every page hides its create, edit and delete buttons from a role without the section's `edit` or `delete` code. **Out of scope:** the mobile app sign-in by `extra.mobile-app`; the owner said it is not needed for now (2026-12-16 «не нужно пока что»), so any staff account still signs in to «Кедр Менеджер».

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

- **R-012.** Each section route gives its pages the role's access: `canEdit` = `<section>:edit`, `canDelete` = `<section>:delete`. For a route group with several sections (orders: `sales.orders`, `sales.history`) the first one gives them, as the backend checks writes against the first section of an endpoint group. Outside a section (profile) every action shows.
- **R-013.** Without `edit` a page shows no create button, no table pencil, no «Редагувати», no reorder arrows, no upload, and no save buttons in edit panels; inline forms that are always open (contacts, requisites, wholesale page, documents) keep their fields but lose «Зберегти»; drag-and-drop reordering and uploading are off. Without `delete` every «Видалити» is hidden.
- **R-014.** Catalog structure (addresses, category texts, the attributes dictionary, deleted rows) still needs `extra.site-structure`, now together with the section's `edit`.
- **R-015.** «Завантажити роздрібні ціни» shows only with `extra.retail-prices` and `catalog.products:edit`; «Оновити сайт» (top bar and «Огляд») only with `edit` of any «Сайт» section; «Нове замовлення» and «Нова стаття» on «Огляд» only with `sales.orders:edit` and `site.articles:edit`.
- **R-016.** Hiding is a convenience: the backend checks the same codes on every request and answers 403 to a request the page did not offer.

## Acceptance scenarios

| ID         | Scenario                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------- |
| **SC-001** | A role with only `catalog.products:view` sees «Каталог → Товари» and no «Огляд»; `/` opens `/catalog`.              |
| **SC-002** | The admin ticks «Видалення» of «Товари»: all three boxes are ticked; saving sends the three codes.                  |
| **SC-003** | The admin deletes «Склад» with two users and picks «Менеджер»; the users move, the list updates, a notice confirms. |
| **SC-004** | «Адміністратор» opens read-only with the explanation; it has no pencil.                                             |
| **SC-005** | «Користувачі» offers «Склад» in the role choice and shows «Склад» in the account's row.                             |
| **SC-006** | A role with only `site.redirects:view` sees the redirects list without «Додати переадресацію», pencils or bins.     |
| **SC-007** | A role with `site.redirects:edit` but no `delete` adds and edits redirects but sees no bin.                         |
| **SC-008** | A role with `site.gallery:view` opens «Галерея» read-only: no add buttons, no arrows, no dragging.                  |

## File-role map

| Path                                                                                   | Responsibility                                                                                |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `libs/admin/core/auth/src/session/session-user.ts`                                     | `SessionUser` with roles, permissions, role title                                             |
| `libs/admin/core/auth/src/session/permission-rules.ts`                                 | named rules over codes (catalog, price types, roles)                                          |
| `libs/admin/core/shell/src/navigation/blocks/*`                                        | menu items with their `permission` codes                                                      |
| `libs/admin/core/shell/src/navigation/menu/first-allowed-path.ts`, `home-redirect.tsx` | R-003 root redirect                                                                           |
| `apps/admin/src/app/router/section-guard.tsx`                                          | `guardSection`: R-003 per route group                                                         |
| `libs/admin/roles/model`                                                               | role and catalog types; permission set and summaries; form rules                              |
| `libs/admin/roles/data-access`                                                         | roles API, zod schemas, mappers                                                               |
| `libs/admin/roles/ui`                                                                  | grid, rights table, special actions, panels, delete dialog                                    |
| `libs/admin/roles/feature`                                                             | page, panel controller, error sentences, routes                                               |
| `libs/admin/users/*`                                                                   | role as any key with title; role options query                                                |
| `libs/admin/shared/access`                                                             | stage 3: `SectionAccess`, `SectionAccessProvider`, `useSectionAccess`, `CanEdit`, `CanDelete` |
| `libs/admin/core/auth/src/routes/require-section.tsx`                                  | stage 3: section route, R-003 «Немає доступу» plus R-012 access                               |
| `libs/admin/core/auth/src/session/permission-rules.ts`                                 | stage 3: `sectionAccess`, `canImportRetailPrices`, `canRefreshSite`                           |
| `libs/admin/shared/ui` (`RowEditAction`, `AdminEditPanel`)                             | stage 3: the pencil and the panel's save buttons follow `canEdit`                             |
| `apps/admin/src/app/slots/session/permission-actions.tsx`                              | stage 3: R-015 retail prices and site refresh buttons                                         |
| `libs/admin/*/feature`, `libs/admin/*/ui`                                              | stage 3: buttons wrapped in `CanEdit` / `CanDelete`                                           |

## Verification

Focused Vitest runs of `admin-core-auth`, `admin-core-shell`, `admin-roles-*`, `admin-users-*`, `admin`; typecheck and lint of the touched projects; `architecture:structure`, `architecture:boundaries`, `docs:check`. Final audit: [code audit](code-audit/audit.md).

## Final audit (frontend-code-audit, 2026-12-16)

[Findings AF-1…AF-7](code-audit/audit.md): five fixed in stage 2, buttons inside other pages fixed in stage 3, E2E accepted. Stage 3 findings AF-8…AF-12 are in the same file.
