# TS-002 — Paste grammar and outcomes

- **Task ID:** TS-002
- **Covers:** SC-007, SC-008, SC-009
- **Depends on:** TS-001
- **Exact paths:** `libs/site/cart/model/src/lib/calculator/paste/{paste-tokens,paste-parser,paste-outcomes}.ts` + specs
- **Test level:** unit
- **Architecture baseline:** [frontend design](../design/frontend.md); no open finding

## Work

Specs first: every row of the behavior examples and the data-model grammar; 100-line cap; one outcome per line; duplicates merged with a note; ambiguous keeps up to 5 choices.

Red → Green → Refactor → Regression: the spec files are written and fail before the production code.

## Evidence

Not started (stage 2).

## Checkpoint

All grammar examples pass as table-driven tests.
