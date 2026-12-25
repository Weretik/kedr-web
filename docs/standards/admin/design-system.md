# Admin design system «Кедровий ліс»

This is the visual standard for Kedr Admin (`apps/admin`). It was chosen by the product owner on 2026-10-25 from the [concept canvas](https://claude.ai/artifact/3zFMpNFF4cNAL56csqFUPY) (option A). Page composition is defined by the [list and detail page standard](list-detail-pages.md); language, states, and accessibility by the [Admin UI rules](admin-ui.md). Mobile and Storefront do not follow this document automatically.

The character is light, warm, and calm: warm neutral grounds, white surfaces with thin borders and soft shadows, brand green as the only accent, bold headings, and short motion that confirms an action.

## Where the tokens live

All tokens are code in `apps/admin/src/app/theme/`; this page describes them, the code is the source of truth.

| File                                  | Owns                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------- |
| `foundation/palette.ts`               | `kedrBrand`, light and dark palettes                                      |
| `foundation/typography.ts`            | Manrope and the type scale                                                |
| `foundation/shadows.ts`               | Two-layer soft shadows                                                    |
| `foundation/motion.ts`                | Durations and easing; mapped onto `theme.transitions` in `admin-theme.ts` |
| `foundation/admin-theme.ts`           | Assembles the theme, breakpoints, `shape.borderRadius: 4`, locales        |
| `components/admin-components.ts`      | All MUI component overrides, merged from the files below                  |
| `components/baseline-and-feedback.ts` | Reduced motion, alerts, avatars, badges, chips, tooltips, `Stack`         |
| `components/buttons-and-inputs.ts`    | Buttons, icon buttons, links, outlined inputs, menus                      |
| `components/surfaces.ts`              | Cards, paper, dialogs, drawers                                            |
| `components/navigation.ts`            | Tabs and the category tree                                                |
| `components/tables.ts`                | Data Grid and MUI tables                                                  |

Feature code uses theme paths (`primary.main`, `text.secondary`, `divider`, `background.paper`, `theme.shadows[1]`, `theme.transitions.create(...)`) and never hard-coded hex values, font stacks, or durations. A new token is added to the theme first and to this page second.

## Color

Brand colors come from the logo and do not change: **green `#3FA435`** and **ink `#0F110F`**.

| Role                                               | Theme path             | Light     | Dark      |
| -------------------------------------------------- | ---------------------- | --------- | --------- |
| Page ground                                        | `background.default`   | `#F5F4EF` | `#111310` |
| Surface (cards, drawer, menus)                     | `background.paper`     | `#FFFFFF` | `#191C18` |
| Text                                               | `text.primary`         | `#0F110F` | `#EEF0EA` |
| Secondary text                                     | `text.secondary`       | `#5C6159` | `#A2A79D` |
| Borders, separators                                | `divider`              | `#E5E3DB` | `#2A2E28` |
| Accent fill (buttons, badges, chart series)        | `primary.main`         | `#3FA435` | `#3FA435` |
| Text and icons on accent fill                      | `primary.contrastText` | `#FFFFFF` | `#0F110F` |
| Accent soft surface (active menu item, highlights) | `primary.light`        | `#E8F3E4` | `#1E3020` |
| Accent text and links                              | `primary.dark`         | `#2A7323` | `#7BCB6F` |
| Inverse surface                                    | `secondary.main`       | `#0F110F` | `#EEF0EA` |

Status colors use `success`, `warning`, `error`, and `info`: `.main` is the text and icon color, `.light` is the soft pill background. Values are in `palette.ts`.

Rules:

- `primary.main` is a fill, not a text color: brand green on white is about 3:1, below the 4.5:1 required for normal text. Text on a green fill is ink. Green text uses `primary.dark`.
- In this palette `primary.light` and `primary.dark` are roles (soft surface and accent text), not lighter or darker shades. In dark mode `primary.dark` is therefore lighter than `main`.
- One accent per screen. Status colors mark state only; they are never decoration.
- Colors that must be told apart also differ in lightness. Each status pill carries a text label, never color alone.

## Typography

[Manrope](https://fonts.google.com/specimen/Manrope) (Cyrillic, weights 400–800) is loaded in `apps/admin/index.html`; the fallback is `"Segoe UI", Roboto, Helvetica, Arial, sans-serif`.

| Use                              | Variant               | Size / weight                           |
| -------------------------------- | --------------------- | --------------------------------------- |
| Page title                       | `h4`–`h3`             | 24–28 px / 800, tight tracking          |
| Card and section title           | `h6`                  | 18 px / 800                             |
| Body and table cells             | `body2`               | 14 px / 400                             |
| Labels, buttons, menu items      | `subtitle2`, `button` | 14 px / 700                             |
| Table headers and section labels | `overline`            | 11 px / 700, uppercase, 0.08em tracking |
| Metadata                         | `caption`             | 12 px / 500                             |

Numbers in tables and metrics use tabular figures (`fontVariantNumeric: 'tabular-nums'`). Buttons are sentence case, never uppercase.

## Shape, spacing, and elevation

- Spacing follows the MUI 8 px grid. Page padding: 16 px on phones, 24 px on tablets, 40 px on desktop. Gap between cards: 16–24 px.
- **Radii: small rounding only, no ovals anywhere in Admin (owner rule, 2026-12-17).** Theme `shape.borderRadius: 4`; cards and paper 8 px; dialogs 12 px; buttons, inputs, and toggle button groups 6 px; single toggle buttons and menu items 4 px; chips and status pills 6 px. A full pill (`999`) is allowed only for tiny count badges and thin progress bars. Radii are set centrally in `apps/admin/src/app/theme` (`components/surfaces.ts`, `components/buttons-and-inputs.ts`, `components/baseline-and-feedback.ts`, `foundation/admin-theme.ts`); feature code never sets a large `borderRadius` in `sx`.
- Cards have a 1 px `divider` border plus `theme.shadows[1]`. Higher shadows are for floating layers only (menus `shadows[4]`, dialogs). Do not stack heavy shadows on flat content.
- Minimum touch target is 44 px (icon buttons in the top bar are 42 px plus their border).

## Motion

Motion is short and purposeful: it confirms an action or shows where something came from. Tokens are in `motion.ts` and available through `theme.transitions`.

| Token        | Value                            | Used for                                   |
| ------------ | -------------------------------- | ------------------------------------------ |
| `fast`       | 150 ms                           | Hover, press, color changes                |
| `base`       | 250 ms                           | Menus, tooltips, entering elements         |
| `slow`       | 350 ms                           | Drawer width, theme switch, layout changes |
| `easing.out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Default                                    |

Rules:

- Animate only `opacity`, `transform`, colors, and, for the navigation drawer, `width` and `margin-left`.
- Press feedback: buttons scale to 0.98, icon buttons to 0.94.
- Entering content may fade up by 8–10 px with a 40–60 ms stagger between cards; never animate every table row.
- `prefers-reduced-motion: reduce` disables animations and transitions globally (`MuiCssBaseline` override). Do not bypass it.

## Shell

- **Navigation drawer** (desktop `lg` and up): permanent and dark in both light and dark themes (fixed colors in `sidebar-colors.ts`, only the on-dark logo; the brand green stays the accent), with a right border; 264 px expanded, 84 px collapsed to icons. The «Згорнути меню» control at the bottom toggles it; the choice is remembered in the browser (`kedr-admin:navigation-collapsed`). Collapsed items keep their accessible name and show a right-side tooltip.
- **Navigation item:** «Огляд» and the items of the collapsed drawer are 44 px high with an icon, a small radius (6 px), muted text at rest and a light overlay on hover; the active one has a green-tinted background with light-green text and `aria-current="page"`. Items inside an open block have **no icon**: 36 px high, indented, a small dot on the left; the active one has light-green text and a green dot with a soft halo, no filled background.
- **Navigation blocks:** «Огляд» stands alone at the top, then collapsible blocks. The block heading is a 44 px button in sentence case with the block icon (Продаж: shopping bag, Каталог: box, Сайт: globe, Робота: clipboard, Звіти: bar chart, Система: gear), an optional counter, and a chevron; an open block has a soft overlay. The block with the current page opens automatically; the user may open several. If a block with the current page is closed, a small green dot next to the heading keeps the user oriented. A counter pill (`groupCounts` prop) appears only above zero and only for something that needs action, such as new orders; no "all good" counters. Collapsed to icons, headings disappear, items show their own icons and blocks are separated by a thin line. A block with no items for the user's role is hidden. Blocks, icons and items are configured in `navigation/blocks/` and joined in `navigation-groups.tsx`.

  | Block   | Put here                                                                                                                                                | Visible to          |
  | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
  | Продаж  | Orders, customers, order documents: everything about a deal with a client                                                                               | Manager, Seo, Admin |
  | Каталог | Products, categories, brands, media library                                                                                                             | Manager, Seo, Admin |
  | Сайт    | Content a site visitor sees: articles, gallery, FAQ, company contacts                                                                                   | Manager, Seo, Admin |
  | Робота  | The staff member's own work: «Мої задачі» board                                                                                                         | Manager, Seo, Admin |
  | Звіти   | Analysis from 1C files in three pages with tabs: «Аналіз продажів», «Аналіз складу», «Дані»; a new report is a tab, not a menu item (`access: 'admin'`) | Admin only          |
  | Система | Access, legal data and staff control: users, requisites, «Звіт роботи» (`access` in `navigation-groups.tsx`)                                            | Admin only          |

  A new page goes into the block by its subject, never into a new block by default. Add a block only when no existing one fits, and record it in this table.

- **Pages with tabs:** when several addresses are tabs of one page, the menu item lists them in `tabs`: it stays active on each, and the page and its tab row are not mounted again when the tab changes (`page-key.ts`).
- **Current order card:** at the bottom of the expanded drawer, a neutral dark card (light overlay and border, not the green active tint) with the position count and a contained green «Оформити» button.
- **Phones and tablets:** the same sidebar opens as a temporary drawer from the menu button; it never collapses.
- **Top bar:** sticky, 72 px, translucent `background.default` with blur and a bottom border; outlined 42 px icon buttons (current order with badge, notifications, theme, profile).
- **Theme:** light, dark, or system through the existing theme menu (`useColorScheme`). The logo switches between `main-logo.svg` and `main-logo-on-dark.svg`.

## Components

Use MUI components with the theme overrides above; do not restyle them locally.

- **Buttons:** one contained primary action per area. In the light theme every contained primary button is filled with `primary.main` green with white text and white icons (`primary.contrastText`); never override this locally with ink text or a custom fill. A primary action has a text label (an icon may accompany it) and no tooltip; icon-only buttons are for secondary actions and need an `aria-label`. Secondary actions are `outlined` (paper with a divider border) or `text`.
- **Status pill:** `StatusPill` from `@admin/shared/ui`: a small chip (6 px radius, not an oval) with a dot, status `.light` background and `.main` text (`neutral` uses `action.hover` and secondary text), always with a label.
- **Tables:** MUI X Data Grid styled by the `MuiDataGrid` theme override: 12 px uppercase column titles on `background.paper`, `divider` row lines, hover `action.hover`, brand focus outline, wrapping footer, compact pagination on phones. Do not add grid `sx` for these. Numbers are right aligned with tabular figures. Every table scrolls inside itself: the `MuiDataGrid` and `MuiTableContainer` theme overrides cap the height to the window (`calc(100dvh - 140px)`) and the width to the card, and the header stays pinned during vertical scroll. Never set a table height, `maxHeight` or `autoHeight` per table; a plain MUI `Table` goes inside a `TableContainer`. The rule against `max-height` and inner scroll applies only to blocks that are not tables.
- **Table states:** `DataGridMessageOverlay` for empty and error rows; an error passes `onRetry`, is announced, and shows «Повторити».
- **Boolean and status columns:** a `StatusPill` with text for a meaningful value; an empty value is a muted «—» with an accessible name.
- **Detail pages:** `AdminDetailHeader`, then `SectionCard`s. The main entity card has an overline eyebrow and an `h5` name; a key amount such as a price or order total is set large with tabular figures. Statuses in details use `StatusPill`.
- **Trees:** MUI X `SimpleTreeView` (`@mui/x-tree-view`) for a hierarchy such as categories; the `MuiTreeItem` override gives the selected item the active navigation look (`primary.light` surface, `primary.dark` text, 4 px radius).
- **Edit panel:** `AdminEditPanel` from `@admin/shared/ui`, a right `Drawer` on `background.default` with a sticky paper header (`h6` title, entity name, close icon) and `SectionCard` blocks. It is the only place to edit an entity; detail pages are read-only with a contained «Редагувати» button, and tables add a pencil next to the eye. The rule is in [list and detail pages](list-detail-pages.md#editing-in-the-right-panel).
- **Dialogs and alerts:** dialogs are for confirmations, pickers, and previews, not edit forms. The theme sets dialog title, content, and action padding and an 800-weight title; standard alerts use the tone `.light` surface, primary text, and a tone icon. Destructive confirmations use a contained `error` button.
- **Motion:** each route fades up on entry (shell); dashboard cards rise in with a 60 ms stagger. The global reduced-motion rule turns both off.
- **List pages:** `AdminPageHeader` (one `h1` and the primary actions) above a `Card variant="outlined"` holding tabs and the grid. Tabs use the theme indicator (3 px, brand green).
- **Menus and tooltips:** menus with a border and the small paper radius (8 px), items 4 px; tooltips use the inverse surface.
- **Search:** every search box in Admin has a magnifier icon at the start: use `SearchField` from `@admin/shared/ui` (`libs/admin/shared/ui/src/lib/inputs/search/search-field.tsx`), never a plain `TextField` for search (owner rule, 2026-12-17).

## Do and don't

- Do use the brand green for one primary action and active state per view.
- Do check both themes and narrow screens against the code.
- Don't add gradients, glassmorphism beyond the top bar, colored left borders on cards, or emoji as icons.
- Don't use green text from `primary.main`, white text on green, or color as the only signal.
- Don't introduce a second typeface or local design tokens in a feature.

## Admin noindex

Admin is never indexed: `apps/admin/index.html` sets `<meta name="robots" content="noindex, nofollow">` and `apps/admin/public/robots.txt` disallows everything. Keep both.
