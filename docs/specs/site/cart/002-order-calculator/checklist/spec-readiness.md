# Specification readiness

Checked 2026-12-12 against the [delivery rules](../../../../../standards/shared/delivery-rules.md#specification-readiness).

- [x] Scope and observable outcome stated ([overview](../requirements/overview.md)); waiting only for the owner's review of the concept.
- [x] Business rules have stable IDs R-001…R-016.
- [x] Scenarios SC-001…SC-024 are Given/When/Then without component, hook, store, library or file names.
- [x] No invented product decisions; points for the owner are listed in [visual design](../design/visual.md#decisions-for-the-owner) with a recommended default.
- [x] Each scenario has a test level ([traceability](../traceability.md)).
- [x] Work split into TS-001…TS-014 and EN-001, each with Covers/Enables, Depends on, exact paths, test level, Work, Evidence and Checkpoint.
- [x] Traceability covers every scenario; every task covers at least one scenario.
- [x] Architecture baseline compares projects, tags, flows, public APIs, data stack and test targets ([frontend design](../design/frontend.md#architecture-baseline)); the only structural change is EN-001.
- [x] Planned file map with exact paths and one role each ([frontend design](../design/frontend.md#planned-file-map)).
- [x] API operations exist in the snapshot; every gap has a workaround and a backend follow-up ([contract](../contracts/api-contract.md#backend-follow-ups)).
- [x] Mutation repeat behavior stated (idempotency key, pending lock, retry policy).
- [x] Non-functional targets in numbers; no personal data in URL, storage, logs or analytics.

## Architecture questions for a new feature

| Question                           | Answer                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Business goal and user             | anonymous list buyer builds and sends an order without phoning (SC-007, SC-017)                                           |
| Non-functional target              | in [overview](../requirements/overview.md#non-functional-requirements); site budgets LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 |
| Access rights                      | ➖ anonymous public page; the backend allows the same anonymous operations                                                |
| Main path end-to-end               | TS-013 paste → send → confirmation                                                                                        |
| Double submit                      | pending lock + one idempotency key per attempt (R-012)                                                                    |
| Personal data in logs or analytics | none (R-016)                                                                                                              |
