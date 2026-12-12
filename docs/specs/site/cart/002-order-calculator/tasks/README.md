# Implementation sequence

All work below waits for owner approval. Start with EN-01 and TS-01. Follow dependencies, then run TS-08 once after integration.

- [EN-01 · Permit the three lookup edges](EN-01.md)
- [TS-01 · Worksheet rules](TS-01.md)
- [TS-02 · Resolve articles](TS-02.md)
- [TS-03 · Restore and share](TS-03.md)
- [TS-04 · Edit and review](TS-04.md)
- [TS-05 · Screen and print layout](TS-05.md)
- [TS-06 · Quick order lifecycle](TS-06.md)
- [TS-07 · Localized private route](TS-07.md)
- [TS-08 · Audit and handoff](TS-08.md)

Write the failing colocated test first. For each changed library use `npx nx run <project>:vite:test -- --run`, then lint and typecheck for affected projects, including site where applicable. Use `npm run architecture:structure`, `npm run architecture:boundaries` and `npm run docs:check` at handoff. No live order. Obtain separate permission for browser, manual, rendered SEO, build or E2E checks and record limitations.
