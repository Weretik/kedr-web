# Order calculator — traceability

Tests are the specs named in each task and in the [feature card](../../../../features/site/order-calculator.md#tests); fresh results in [implementation evidence](verification/implementation.md).

| Scenario | Rules               | Tasks / enablers               | Test level                    | Tests          | Evidence                                                        | Status |
| -------- | ------------------- | ------------------------------ | ----------------------------- | -------------- | --------------------------------------------------------------- | ------ |
| SC-001   | R-001, R-013        | TS-005, TS-011                 | component                     | specs per task | [TS-005 evidence](tasks/TS-005-calculator-frame.md#evidence)    | done   |
| SC-002   | R-002, R-004, R-006 | TS-001, TS-004, TS-006, TS-011 | unit + component              | specs per task | [TS-006 evidence](tasks/TS-006-add-products.md#evidence)        | done   |
| SC-003   | R-004               | TS-004, TS-006                 | unit + component              | specs per task | [TS-006 evidence](tasks/TS-006-add-products.md#evidence)        | done   |
| SC-004   | R-004               | TS-004, TS-006                 | unit + component              | specs per task | [TS-006 evidence](tasks/TS-006-add-products.md#evidence)        | done   |
| SC-005   | R-002, R-003        | TS-001, TS-007                 | unit + component              | specs per task | [TS-001 evidence](tasks/TS-001-calculator-lines.md#evidence)    | done   |
| SC-006   | R-003, R-006        | TS-001, TS-007                 | unit + component              | specs per task | [TS-007 evidence](tasks/TS-007-calculation-sheet.md#evidence)   | done   |
| SC-007   | R-005               | TS-002, TS-004, TS-006, TS-013 | unit + component + E2E        | specs per task | [TS-002 evidence](tasks/TS-002-paste-parser.md#evidence)        | done   |
| SC-008   | R-005               | TS-002, TS-006                 | unit + component              | specs per task | [TS-002 evidence](tasks/TS-002-paste-parser.md#evidence)        | done   |
| SC-009   | R-005, R-006        | TS-001, TS-002, TS-006         | unit + component              | specs per task | [TS-002 evidence](tasks/TS-002-paste-parser.md#evidence)        | done   |
| SC-010   | R-007               | TS-001, TS-007, TS-008         | unit + component              | specs per task | [TS-007 evidence](tasks/TS-007-calculation-sheet.md#evidence)   | done   |
| SC-011   | R-006               | TS-007, TS-008                 | component                     | specs per task | [TS-007 evidence](tasks/TS-007-calculation-sheet.md#evidence)   | done   |
| SC-012   | R-008, R-009        | TS-003, TS-004, TS-010         | unit + integration            | specs per task | [TS-010 evidence](tasks/TS-010-calculator-store.md#evidence)    | done   |
| SC-013   | R-009               | TS-003, TS-010                 | integration                   | specs per task | [TS-010 evidence](tasks/TS-010-calculator-store.md#evidence)    | done   |
| SC-014   | R-010               | TS-003, TS-011                 | unit + integration            | specs per task | [TS-011 evidence](tasks/TS-011-calculator-page.md#evidence)     | done   |
| SC-015   | R-010, R-008        | TS-003, TS-010                 | unit + integration            | specs per task | [TS-010 evidence](tasks/TS-010-calculator-store.md#evidence)    | done   |
| SC-016   | R-011               | TS-005                         | component                     | specs per task | [TS-005 evidence](tasks/TS-005-calculator-frame.md#evidence)    | done   |
| SC-017   | R-012               | TS-003, TS-008, TS-011, TS-013 | component + integration + E2E | specs per task | [TS-011 evidence](tasks/TS-011-calculator-page.md#evidence)     | done   |
| SC-018   | R-012               | TS-008, TS-011                 | component + integration       | specs per task | [TS-011 evidence](tasks/TS-011-calculator-page.md#evidence)     | done   |
| SC-019   | R-012               | TS-008, TS-011                 | component + integration       | specs per task | [TS-011 evidence](tasks/TS-011-calculator-page.md#evidence)     | done   |
| SC-020   | R-007, R-012        | TS-001, TS-008                 | unit + component              | specs per task | [TS-008 evidence](tasks/TS-008-summary-and-send.md#evidence)    | done   |
| SC-021   | R-001, R-013        | TS-005, TS-007                 | component                     | specs per task | [TS-005 evidence](tasks/TS-005-calculator-frame.md#evidence)    | done   |
| SC-022   | R-014               | TS-005, TS-012                 | component                     | specs per task | [TS-012 evidence](tasks/TS-012-entry-links.md#evidence)         | done   |
| SC-023   | R-015               | EN-001, TS-009, TS-011         | unit + curl after build       | specs per task | [TS-009 evidence](tasks/TS-009-calculator-metadata.md#evidence) | done   |
| SC-024   | R-016               | TS-003, TS-010                 | unit + integration            | specs per task | [TS-010 evidence](tasks/TS-010-calculator-store.md#evidence)    | done   |
