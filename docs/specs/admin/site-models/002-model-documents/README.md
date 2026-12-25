# 002 — Documents of a model

- **Client:** React Admin (`libs/admin/site-models`)
- **Backend:** KedrStore spec `catalog/016-model-documents` (contract source of truth)
- **Site part:** [Site product 004](../../../site/product/004-model-documents/README.md)
- **Status:** implemented 2026-12-25; audit below
- **Source:** owner request of 2026-12-24, variant 3 and concept accepted 2026-12-25

## Goal

Staff add PDF files (instructions and similar) to a site model, name them in Ukrainian and Russian, order, replace and remove them. Visitors see them on the model page.

## Rules

- R-01 **Tab.** The model page has the tab «Документи (N)» between «Характеристики» and «SEO та опис»: a read-only table with both titles and the file («Відкрити · PDF · 2,4 МБ») and «Редагувати документи» for people who may edit.
- R-02 **Panel.** Editing is the shared right panel «Документи моделі» (`?panel=documents-{id}`): each file with its titles, up, down, delete and «Замінити файл»; «Додати файл» below. The hint says that every visitor can download the file.
- R-03 **Limits.** PDF, up to 20 MB, at most 10 files, titles up to 150 characters, the Ukrainian title required. The panel checks this before sending; the backend checks again, including the content of the file.
- R-04 **Saving.** Nothing is sent until «Зберегти»: the new files are uploaded one by one, then the whole list is saved once. An uploaded file is not sent again when the save is repeated. All buttons are locked while saving.
- R-05 **Conflict.** The list is saved with the version it was read with; a 409 keeps the edits on the screen and asks to press «Скасувати» and repeat them on the current list.
- R-06 **Closing.** «Скасувати» drops the edits; closing with the cross keeps them until the page is left, like the other panels.
- R-07 **Proposal.** A model that is not accepted yet takes no documents: the tab asks to accept it first.

## Scenarios

| ID    | Scenario                                                             | Proof                                                   |
| ----- | -------------------------------------------------------------------- | ------------------------------------------------------- |
| SC-01 | Add, name and reorder, then save once                                | `site-model-documents-panel.spec.tsx`                   |
| SC-02 | No Ukrainian title, or not a PDF: nothing is sent                    | `site-model-documents-panel.spec.tsx`                   |
| SC-03 | A repeated save does not upload the file twice                       | `site-model-documents-panel.spec.tsx`                   |
| SC-04 | A conflict keeps the edits, «Скасувати» shows the current list       | `site-model-documents-panel.spec.tsx`, drafts hook spec |
| SC-05 | The tab shows the files and opens the panel; a proposal shows a note | `site-model-page.spec.tsx`                              |

## File-role map (`libs/admin/site-models/`)

| Role                           | File                                                              |
| ------------------------------ | ----------------------------------------------------------------- |
| Entities                       | `model/src/entities/documents/site-model-document.ts`             |
| File rules, size label         | `model/src/validators/site-model-document-rules.ts`               |
| Panel address                  | `model/src/queries/site-model-panel-url.ts`                       |
| Requests, mapping, schemas     | `data-access/src/{api,mappers,validators}/site-model-documents.*` |
| Read-only card                 | `ui/src/details/model-documents/`                                 |
| One file's fields, file button | `ui/src/panels/model-documents/`                                  |
| Drafts                         | `feature/src/model/site-model-document-drafts.ts`                 |
| Draft state, saving            | `feature/src/hooks/model-documents/`                              |
| Tab block, panel               | `feature/src/components/model-documents/`                         |
| Error texts                    | `feature/src/errors/site-model-documents-error-message.ts`        |

## Final audit (2026-12-25)

Skill `frontend-code-audit`, scope: this feature in Admin and Site. Targets come from the backend quality targets (API read P95 ≤ 1 s, write P95 ≤ 2 s) and Core Web Vitals «good» for public pages (not measured yet), so there is no speed verdict. The model page makes no new request for documents; the file route makes one API read and one CDN read per download.

| ID    | Severity | Finding                                                                                             | Status                                                                                          |
| ----- | -------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| AF-01 | Medium   | `site/product/data-access/mappers` reached seven production files.                                  | Fixed: the document mapping lives in `site-model.mapper.ts`; the structure check passes.        |
| AF-02 | Medium   | The editor hook held the draft state and the saving (four `useState` and three requests).           | Fixed: split into `use-site-model-document-drafts.ts` and `use-site-model-documents-editor.ts`. |
| AF-03 | Low      | Uploading and downloading a file has no end-to-end test: the E2E stack has no file storage.         | Accepted: component, hook and route specs cover the flow; backend tests cover the storage port. |
| AF-04 | Low      | A file uploaded by a save that was then abandoned stays in storage without a document.              | Accepted: described in the backend spec; the file is not listed anywhere.                       |
| AF-05 | High     | The site failed on every model page when the backend is older than the site (found by the E2E job). | Fixed: a missing `documents` field means no files; covered by `site-model-loader.spec.ts`.      |

Checked without findings: layer boundaries, folder shape and file sizes, thin route, server-only file lookup, no client code added to the site, repeated submits (pending lock, versioned `PUT`, no retry of mutations), access (`CanEdit` and the backend policy), catalog and cards updated. No new ADR: no new app, framework, hosting, state or transport.

## Evidence

Vitest, lint and typecheck of `site-product-{model,data-access,ui,feature}`, `admin-site-models-{model,data-access,ui,feature}`, typecheck of `site` and `admin`; `architecture:structure`, `architecture:boundaries`, `docs:check`. Not run: browser, visual and E2E checks, production build.
