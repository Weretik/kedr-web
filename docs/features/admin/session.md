# Admin Session and Shell

**Entry point:** [AppRouter](../../../apps/admin/src/app/router/app-router.tsx) opens `/login` and wraps every other route in `RequireAdminSession`, [AdminShellSessionProvider](../../../libs/admin/core/shell/src/providers/admin-shell-session-provider.tsx), and `AdminLayout`.

- The browser session is an HttpOnly cookie set by `POST /api/auth/cookie/login`; JavaScript never sees a token. [session-transport](../../../libs/admin/core/auth/src/session/session-transport.ts) signs in, reads `GET /api/auth/session/me`, and signs out with the CSRF header. [auth-session](../../../libs/admin/core/auth/src/session/auth-session.ts) keeps the result in [session-store](../../../libs/admin/core/auth/src/session/session-store.ts). See the [contract](../../contracts/identity/session.md).
- Without a session, [RequireAdminSession](../../../libs/admin/core/auth/src/routes/require-admin-session.tsx) sends the user to [LoginPage](../../../libs/admin/core/auth/src/pages/login-page.tsx) with `?returnTo=` and the page returns there after sign-in ([login-return-path](../../../libs/admin/core/auth/src/routes/login-return-path.ts) accepts only in-app paths). The page is titled «Вхід у Кедр Офіс» (browser tab «Кедр Офіс») and on desktop has a dark side panel with the cabinet's name and what is inside, as in Brevi Office. A signed-in account whose roles give no permission sees the full-screen [NoAccessPage](../../../libs/admin/core/auth/src/pages/no-access-page.tsx).
- Any API `401` (session expired, password changed, account blocked) sets the session to anonymous through the API client's `onUnauthenticated`, which opens the login page. Every non-GET request carries `X-CSRF-Token` from the `kedr.csrf` cookie ([csrf-request interceptor](../../../libs/admin/shared/api-client/src/middleware/csrf-middleware.ts)).
- The session carries the role keys, the permission codes and the role title of `session/me` ([SessionUser](../../../libs/admin/core/auth/src/session/session-user.ts), spec [002](../../specs/admin/users/002-role-permissions/README.md)). Every route group sits under [guardSection](../../../apps/admin/src/app/router/section-guard.tsx), the layout route [RequireSection](../../../libs/admin/core/auth/src/routes/require-section.tsx) with the section's `view` code, which shows "Немає доступу" inside the layout and otherwise gives the pages the role's edit and delete of the section, plus `canEditSeo` (the section's edit together with `extra.seo`, held by «SEO-адмін» only, [spec 003](../../specs/admin/users/003-seo-administrator/README.md)) ([section access](../../../libs/admin/shared/access/src/index.ts): `useSectionAccess`, `CanEdit`, `CanDelete`; the table pencil and the save buttons of every edit panel follow it, spec 002 stage 3); the admin root opens the first allowed menu page ([HomeRedirect](../../../libs/admin/core/shell/src/navigation/menu/home-redirect.tsx)). The shell receives an `AdminShellUser` from the app ([shell-user](../../../apps/admin/src/app/router/shell-user.ts)): each menu item carries its `permission` code and shows only when the user has it, and the [profile menu](../../../libs/admin/core/shell/src/top-bar/profile-menu.tsx) shows the avatar, a card with name, email and role, and the items "Мій кабінет" ([profile](profile.md)) and "Вийти". After an own profile change, `refreshSession()` re-reads `me` so the header updates. The backend still enforces every policy.
- [AdminLayout](../../../libs/admin/core/shell/src/layout/admin-layout.tsx) and navigation belong to `core/shell`; dashboard, products, orders, clients, and [users](users.md) connect their routes through AppRouter. AppRouter clears the local order product set on explicit sign-out.
- [AdminSidebar](../../../libs/admin/core/shell/src/layout/admin-sidebar.tsx) holds the logo with a role badge (Admin, SEO, Manager, or Staff for a role made in [«Ролі та доступ»](roles.md), from `AdminShellUser.roleBadge`, mapped in [toShellUser](../../../apps/admin/src/app/router/shell-user.ts)), grouped navigation, and current order card; collapsed, it shows the Kedr emblem. The [top bar](../../../libs/admin/core/shell/src/top-bar/admin-top-bar.tsx) takes domain buttons through the `topBarActions` slot of `AdminLayout` (AppRouter puts [«Оновити сайт зараз»](site-refresh.md) there); its title is `AdminShellUser.cabinetTitle`: «Кабінет адміністратора», «Кабінет SEO-адміна», «Кабінет SEO-спеціаліста», or «Кабінет менеджера». The favicon lives in `apps/admin/public/`. On `lg` and up it sits in a permanent drawer that collapses to icons (264 ↔ 84 px); [useNavigationCollapsed](../../../libs/admin/core/shell/src/navigation/drawer/use-navigation-collapsed.ts) remembers the choice in `localStorage`. Below `lg` it opens as a temporary drawer. Visual rules: [design system](../../standards/admin/design-system.md); SDD: [redesign 001](../../specs/admin/redesign/001-design-system-and-shell/README.md).

## Architecture

```mermaid
flowchart LR
Router["AppRouter"] --> Login["LoginPage /login"]
Router --> Guard["RequireAdminSession"]
Guard -->|guest| Login
Guard -->|not staff| NoAccess["NoAccessPage"]
Guard --> Provider["AdminShellSessionProvider (user, logout, profileHref)"]
Provider --> Layout["AdminLayout"]
Layout --> Nav["AdminNavigation (items by permission code)"]
Layout --> Routes["Dashboard, Products, Orders, Clients"]
Layout --> Role["guardSection: RequireSection by section view code, sets edit and delete"] --> Users["Section routes"]
Login --> Session["auth-session + session-store"]
Guard --> Session
Session --> Transport["session-transport"] --> API["/api/auth/cookie/*, /api/auth/session/me"]
ApiClient["api-client interceptors (CSRF, 401)"] -->|onUnauthenticated| Session
```

## Code structure

Actual entry points and primary feature files (other files in these directories are omitted):

```text
apps/admin/
  src/app/router/
    app-router.tsx                        # login route, session guard, route groups by section
    section-guard.tsx                     # guardSection: the view code of a section opens its routes
    shell-user.ts                         # maps the session user to the shell's AdminShellUser
  src/app/theme/                          # design system: foundation/ (palette, typography, shadows, motion, theme), components/ (MUI overrides)
libs/admin/core/
  auth/src/components/
    login-intro-panel.tsx                 # dark «Кедр Офіс» side: what the cabinet holds (desktop only)
    password-field.tsx                    # show/hide password, Caps Lock hint
  auth/src/pages/
    login-page.tsx                        # «Вхід у Кедр Офіс» form, return to the previous page
    login-error-message.ts                # 401/429/offline messages
    no-access-page.tsx                    # full-screen or in-layout "no access"
  auth/src/routes/
    login-return-path.ts                  # safe returnTo handling
    require-admin-session.tsx             # guest → login, non-staff → no access
    require-role.tsx                      # layout route for role-gated sections
  auth/src/session/
    auth-session.ts                       # login, logout, bootstrap
    session-store.ts                      # loading/anonymous/authenticated state
    session-transport.ts                  # cookie session HTTP calls
    session-user.ts                       # roles: isStaff, canManageUsers
    use-admin-session.ts                  # React hook
  shell/src/
    admin-layout.tsx                      # drawers and content offset
  shell/src/components/layout/
    admin-sidebar.tsx                     # logo, navigation, current order, collapse control
  shell/src/components/navigation/
    admin-navigation.tsx                  # collapsible blocks, role filtering, collapsed rendering
    navigation-groups.tsx                 # block and item config: add new pages here
    sidebar-colors.ts                     # fixed dark drawer colors
    use-navigation-collapsed.ts           # remembered collapsed state
  shell/src/components/top-bar/profile/   # avatar button, profile card, "Мій кабінет" and sign-out
  shell/src/providers/
    admin-shell-session-provider.tsx      # user and logout for the shell
libs/admin/shared/
  api-client/src/csrf/
    csrf-token.ts                         # reads kedr.csrf
  api-client/src/interceptors/
    csrf-request.interceptor.ts           # X-CSRF-Token on unsafe methods
    unauthorized.interceptor.ts           # 401 → onUnauthenticated
```

## Tests

Spec files sit next to the code in each project. Focused runs:

- `libs/admin/core/auth` (4 spec files: login page, session guard, role guard, return path): `npx nx run admin-core-auth:vite:test -- --run`
- `libs/admin/core/shell` (4 spec files, including navigation, badge, and title by role): `npx nx run admin-core-shell:vite:test -- --run`
- `apps/admin` (3 spec files): `npx nx run admin:vite:test -- --run`
