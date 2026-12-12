# Order calculator — task graph

Stage 2 runs these tasks after the owner approves the concept. Each task has one responsibility; the spec file is written before the code.

## Phases

1. Model (pure, no React): EN-001, TS-001, TS-002, TS-003.
2. Data: TS-004.
3. UI blocks (props and callbacks only): TS-005 → TS-006, TS-007, TS-008.
4. SEO: TS-009.
5. Feature composition: TS-010 → TS-011.
6. Entry points: TS-012.
7. Verification and documentation: TS-013, TS-014 (one full feature audit at the end).

## Task index

| ID     | Responsibility                                                                               | Covers / enables                                       | Depends on                                             | File                                         | Status  |
| ------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------- | ------- |
| EN-001 | Move checkout metadata into `metadata/checkout/` so the cart SEO library can serve two pages | TS-009                                                 | none                                                   | [task](enablers/EN-001-seo-library-pages.md) | planned |
| TS-001 | Calculator lines: types, reducer, totals, line status                                        | SC-002, SC-005, SC-006, SC-009, SC-010, SC-020         | none                                                   | [task](TS-001-calculator-lines.md)           | planned |
| TS-002 | Paste grammar and outcomes                                                                   | SC-007, SC-008, SC-009                                 | TS-001                                                 | [task](TS-002-paste-parser.md)               | planned |
| TS-003 | Share link, storage codec and order command                                                  | SC-012, SC-013, SC-014, SC-015, SC-017, SC-024         | TS-001                                                 | [task](TS-003-share-storage-command.md)      | planned |
| TS-004 | Cached product lookups and their Server Functions                                            | SC-002, SC-003, SC-004, SC-007, SC-008, SC-012, SC-015 | TS-001                                                 | [task](TS-004-catalog-lookups.md)            | planned |
| TS-005 | Page frame, copy, scoped theme and print styles                                              | SC-001, SC-016, SC-021, SC-022                         | TS-001                                                 | [task](TS-005-calculator-frame.md)           | planned |
| TS-006 | Search and paste blocks                                                                      | SC-002, SC-003, SC-004, SC-007, SC-008, SC-009         | TS-005                                                 | [task](TS-006-add-products.md)               | planned |
| TS-007 | Lines table and phone rows                                                                   | SC-005, SC-006, SC-010, SC-011, SC-012, SC-021         | TS-005                                                 | [task](TS-007-calculation-sheet.md)          | planned |
| TS-008 | Summary, contacts form and send results                                                      | SC-010, SC-017, SC-018, SC-019, SC-020                 | TS-005                                                 | [task](TS-008-summary-and-send.md)           | planned |
| TS-009 | Calculator metadata and breadcrumbs                                                          | SC-023                                                 | EN-001                                                 | [task](TS-009-calculator-metadata.md)        | planned |
| TS-010 | Browser store and persistence                                                                | SC-012, SC-013, SC-015, SC-024                         | TS-001, TS-003                                         | [task](TS-010-calculator-store.md)           | planned |
| TS-011 | Controllers, platform adapters, page, route and sitemap                                      | SC-001…SC-022 (composition)                            | TS-002, TS-004, TS-006, TS-007, TS-008, TS-009, TS-010 | [task](TS-011-calculator-page.md)            | planned |
| TS-012 | Entry links in the shell and the wholesale page                                              | SC-022                                                 | TS-011                                                 | [task](TS-012-entry-links.md)                | planned |
| TS-013 | End-to-end journey                                                                           | SC-007, SC-017                                         | TS-011                                                 | [task](TS-013-e2e-journey.md)                | planned |
| TS-014 | Documentation, maps and the feature audit                                                    | all                                                    | TS-001…TS-013                                          | [task](TS-014-docs-and-audit.md)             | planned |
