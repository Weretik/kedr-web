# 003 — «SEO-адмін»: the only role that changes SEO

- **Application:** Admin React (`apps/admin`)
- **Status:** Implemented 2026-12-25 (branch `feat/seo-admin-role`)
- **Backend:** KedrStore spec `identity/004-seo-administrator` (role `SeoAdmin`, special action `extra.seo`)
- **Source:** owner request in the project thread of 2026-12-25: a new role with every administrator right that alone changes SEO; everyone else only views it

## Product rules

- **R-001.** «SEO-адмін» is a locked role like «Адміністратор»: it has every right, opens every page, and changes its own email and password.
- **R-002.** SEO is changed only by «SEO-адмін»: «SEO сторінок», «Налаштування SEO сайту», «Переадресації»; the addresses of categories, products, models and articles; the «SEO» and «Пошук і поширення» tabs of a category; the SEO title and description of a model and an article.
- **R-003.** Everyone else who could open these places still sees them read-only. A read-only SEO field inside an editable form says «Змінює лише SEO-адмін»; the form sends its stored value back unchanged. A form that only changes an address is not shown.
- **R-004.** «Ролі та доступ» shows «Усе» for «SEO-адмін» and «Усе, крім змін SEO» for «Адміністратор»; no other role is offered SEO edits.
- **R-005.** The mobile app is out of scope (owner, 2026-12-25): it does not know the role yet, so «SEO-адмін» sees «Немає доступу» there.
- **R-006.** Hiding is a convenience: the backend answers 403 to an SEO change from any other role.

## File-role map

| Path                                                                               | Responsibility                                                                   |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `libs/admin/shared/access`                                                         | `SectionAccess.canEditSeo`, the read-only hint                                   |
| `libs/admin/core/auth/src/session`                                                 | `sectionAccess` (section edit and `extra.seo`), `isAdministrator` for both roles |
| `apps/admin/src/app/router/shell-user.ts`                                          | cabinet title, badge and role label                                              |
| `libs/admin/{categories,products}/feature`, `libs/admin/{articles,site-models}/ui` | R-002, R-003 inside the pages                                                    |
| `libs/admin/roles/{model,ui}`                                                      | R-004 summary and the note of a locked role                                      |
| `libs/admin/users/{model,ui}`                                                      | `isAdministratorRole` for account actions and own credentials                    |

## Rollout

Backend first (the migrate job creates the role), then the admin, then an administrator gives the role in «Користувачі». Until someone has the role, nobody changes SEO. The mobile app needs its own change before this role can sign in there.

## Verification

Focused tests, typecheck and lint of the touched Admin projects; `architecture:structure`, `architecture:boundaries`, `docs:check`.

## Final audit (frontend-code-audit, 2026-12-25)

- **Boundaries, folders, file size:** both structure checks pass with no new deviation.
- **Access:** every R-002 place asks `canEditSeo` or the section's own edit code, the same rights the backend checks.
- **Repeated submits:** no new mutation; the existing pending locks stay.
- **AF-1 (High, open, deferred by the owner):** the mobile app drops an unknown role, so «SEO-адмін» has no access there; needs `sessionRoles`, `isStaff` and `isAdmin` in `libs/mobile/core/auth` and the role label and own credentials in `libs/mobile/profile`.
- **AF-2 (Medium, fixed):** own email and password in the admin were allowed by the `Admin` key only; both roles are covered now.
- **Performance:** no new request or bundle dependency, so no quality target is affected.
