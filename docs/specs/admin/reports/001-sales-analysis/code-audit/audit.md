# Feature audit: Admin «Звіти» (sales analysis)

- **Scope:** `libs/admin/reports/{model,data-access,ui,feature}`, `libs/admin/core/auth` (`canViewReports`), `libs/admin/core/shell/src/navigation` (blocks split), `apps/admin/src/app/router/app-router.tsx`, `libs/admin/work/model` (activity label), the contract snapshot and generated types.
- **Date:** 2026-12-16, after implementation, by skill `frontend-code-audit`.
- **Sources:** [code organization](../../../../../standards/shared/code-organization.md), [design system](../../../../../standards/admin/design-system.md), [idempotency rules](../../../../../standards/shared/idempotency-rules.md), [contracts](../../../../../contracts/README.md), KedrStore `docs/sdd/architecture/overview/quality-targets.md`, feature review list of the architecture toolkit.
- **Method:** static review of every changed file, `npm run architecture:structure`, `npm run architecture:boundaries`, `npm run docs:check`, lint, typecheck and focused tests of the changed projects. No browser or E2E run (not permitted without the owner's separate consent).

## Step 0: quality targets

The client depends on the API read P95 targets of KedrStore; the two heavy reads (by month, deviations) run under the `HeavyOperation` limit and page or cap in SQL (backend audit). The project still has no target for Admin screen load time (known, retail prices audit AF-001).

## Checks

| Check              | Result                                                                                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Boundaries         | feature → ui, data-access, model of its own domain → shared ui and api-client; shell has literal paths, no import of the domain; `architecture:boundaries` passed for 179 projects.      |
| Layers and folders | Role folders only; largest folder `feature/src/hooks` 6 production files; the menu file passed 150 lines and was split into `navigation/blocks/`; `architecture:structure` 0 deviations. |
| File size          | Largest component `deviation-filters.tsx` ~90 lines, largest module `reports.api.ts` ~130 lines.                                                                                         |
| Responsibilities   | Formats, deviation texts, threshold rule and link search are pure functions with specs; pages compose a controller hook and blocks.                                                      |
| API path           | Typed `apiClient` through `apiCall`; zod schemas check every answer; contract synced from the backend branch (re-sync from `master` after the KedrStore PR merges).                      |
| Access             | `canViewReports` = Admin = backend `RequireAdminRole`; routes in `RequireRole`, menu items `access: 'admin'`; shell spec covers Admin and manager.                                       |
| Repeated submits   | «Завантажити» and «Зберегти» are disabled while their request runs; the backend replaces the month and sets the link, so no key (R-7).                                                   |
| Tests first        | Specs written with each file; model 12, data-access 7, ui 12, feature 15, shell 21, auth 19 pass.                                                                                        |

## Findings

| ID     | Severity | Finding                                                                                                                                                                  | Status                                                                                             |
| ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| AF-001 | Low      | `deviation-table.tsx` and `sales-months-list.tsx` formatted values inside the component (pure logic in a component); `deviation-sections.tsx` built the «Зазвичай» text. | Fixed and verified: `model/src/mappers/deviation-text.ts` and `formatUploadedAt` with specs.       |
| AF-002 | Low      | `sales-by-month-table.tsx` held two components (`SalesCell` inside).                                                                                                     | Fixed and verified: `ui/src/tables/sales-cell.tsx` with its spec.                                  |
| AF-003 | Low      | `navigation-groups.tsx` grew past 150 lines with the new block.                                                                                                          | Fixed and verified: `navigation/blocks/{business,staff}-blocks.tsx`, structure check passes.       |
| AF-004 | Info     | No end-to-end journey for upload → deviations.                                                                                                                           | Accepted: scenarios are covered by component and page specs; an E2E run needs the owner's consent. |

Re-audit 2026-12-16 of the change (whole Google sheet in one upload, «Немає на сайті» for buyers): the per-month line text is a pure function `model/src/mappers/upload-text.ts` with a spec; the mark is one mutation in `data-access` through the typed client, its submit shares the panel's pending lock (`saving` covers linking and marking), the button shows only for buyers, the row label is grey (not a warning, R-6); hook 75 lines, panel 112, API slice 152; structure and boundary checks pass, no new baseline entry. No new finding.

Re-audit 2026-12-16 of charts and the upload key: chart data are pure functions in `model/src/mappers/{sales-chart-data,deviation-chart-data}.ts` with specs; chart components sit in `ui/src/details` (read-only views), the deviation chart panel in `feature/src/components`; the feature hooks folder grew to seven files and was split by meaning into `hooks/{sales,uploads,links}`; key mutations share one pending lock; a new key repeats harmlessly (it replaces the key), so no idempotency key. Structure and boundary checks pass. No new finding.

Re-audit 2026-12-16 of the background upload (R-10): the queued file and its state text are `model/src/entities/sales-upload.ts` and pure `model/src/mappers/upload-status.ts` with a spec (pending, «finished since», state text); the upload and the list are a separate slice `data-access/src/api/sales-uploads.api.ts` injected into `reportsApi` (tags shared, `reports.api.ts` stays one responsibility) with zod schemas in `validators/sales-upload.schemas.ts`; polling follows the project rule (15 s) and stops when nothing waits (second subscription with `skip`, no `useEffect`); finished files invalidate months and links in `onQueryStarted`; the list is a read-only view in `ui/src/details`; page 80 lines, hooks 33 and 22 lines; «Завантажити» keeps its pending lock, and a repeated send queues the file again, whose processing replaces the same months (backend idempotency row), so no key. Structure check 0 deviations, boundaries pass for 179 projects. No new finding.

Re-audit 2026-12-16 of R-11 (theme colors, clear deviation texts): chart colors come from one hook `ui/src/components/chart-colors.ts` reading the theme (`theme.vars` when CSS variables are on), no hard-coded hex left in the charts; the charts moved from `details/` to the `components/` role folder (details back to 6 files); the empty-currency rule and the short axis number are pure functions in `model/src/mappers/sales-chart-data.ts` with specs; the explanation lines are `describeUsual` in `model/src/mappers/deviation-text.ts` with a spec. Structure check 0 deviations. No new finding.

No open finding blocks delivery.

Re-audit 2026-12-16 of the removal of the upload key (owner: upload only with the button): `UploadKeyCard`, `useUploadKey`, `upload-key.api`, its schema and `uploadByKeyUrl` are deleted with their specs; `SalesUpload` has no `source` and the list no «зі скрипта». No new findings; structure check and the four projects' lint, typecheck and tests pass.
