# Site product 004: documents of a model

**Status:** implemented 2026-12-25. **App:** Site (Next.js). **Feature card:** [Site product details](../../../../features/site/product.md). **Backend:** KedrStore spec `catalog/016-model-documents`. **Admin part:** [Admin site models 002](../../../admin/site-models/002-model-documents/README.md).

## Goal

A visitor finds the instructions and other PDF files of a model at once and downloads them (owner request 2026-12-24, variant 3 and concept accepted 2026-12-25).

**Out of scope:** files of a single product, other formats than PDF, a badge in lists, documents only for signed-in people (every file here is public).

## Rules

- R-01 **Nothing without files.** A model with no documents shows neither the link nor the block. A product shown without a model has no documents. A backend without this field means no files, so the page never depends on the release order.
- R-02 **Link.** «Інструкції та документи (N)» stands under the quantity and «У кошик», before the wholesale note, and leads to `#documents` on the same page.
- R-03 **Block.** «Документи» follows the variants table and stands above «Опис». A row: file icon, title (opens the PDF in a new tab), «PDF · 2,4 МБ», «Завантажити» (icon only on phones, 44px). The order is the admin's; the title is in the page language, Ukrainian when there is no Russian one (backend).
- R-04 **Address and file name.** Files are served from `/{locale}/product/{slug}/documents/{id}` and streamed from the CDN, because browsers ignore the `download` name for another domain. The file is named by its title.
- R-05 **Fresh lookup.** The route asks the API for the file without the cache: a cached page may be hours old, while a replaced file is already gone from the CDN. The id of a document survives a file replacement, so a link stays valid. Only an address on our CDN is fetched.
- R-06 **Search.** A file of a model in a category closed from search answers `X-Robots-Tag: noindex`; a former model slug answers 308; an unknown document 404; the API or the CDN down 503 with `Retry-After`.

## Scenarios

| ID    | Scenario                                                       | Proof                                                              |
| ----- | -------------------------------------------------------------- | ------------------------------------------------------------------ |
| SC-01 | A model with files shows the link with the count and the block | `model-page.spec.tsx`, `ui/documents` specs                        |
| SC-02 | A model without files shows neither                            | `model-page.spec.tsx`, `ui/documents` specs                        |
| SC-03 | The file opens under its title                                 | `document-response.spec.ts`, `document-disposition.spec.ts`        |
| SC-04 | Unknown, moved, closed and unavailable answers (R-06)          | `document-response.spec.ts`, `site-model-document-request.spec.ts` |

## File-role map (`libs/site/product/`)

| Role                 | File                                                                           |
| -------------------- | ------------------------------------------------------------------------------ |
| Entities, path       | `model/src/lib/entities/site-model.ts`, `model/src/lib/paths/product-paths.ts` |
| Mapping              | `data-access/src/lib/mappers/site-model.mapper.ts`                             |
| Uncached file lookup | `data-access/src/lib/requests/site-model-document-request.ts`                  |
| Link, block, size    | `ui/src/lib/documents/`                                                        |
| Page views           | `feature/src/lib/model/model-view.ts`, `model-page.tsx`                        |
| File answer and name | `feature/src/lib/documents/`                                                   |
| Route                | `apps/site/src/app/[locale]/product/[slug]/documents/[id]/route.ts`            |

## Audit

One final audit covers both frontend parts: [audit](../../../admin/site-models/002-model-documents/README.md#final-audit-2026-12-25).
