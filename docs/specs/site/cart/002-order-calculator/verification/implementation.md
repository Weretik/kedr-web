# Order calculator — implementation evidence (stage 2)

Date: 2026-12-12, branch `feat/order-calculator-opus`. Commands run from the repository root.

| Command                                                                                | Result                                                      |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `npx vitest run --config libs/site/cart/model/vite.config.mts`                         | 16 files, 144 tests passed (54 in `calculator/**`)          |
| `npx vitest run --config libs/site/cart/data-access/vite.config.mts`                   | 4 files, 47 tests passed (11 new)                           |
| `npx vitest run --config libs/site/cart/seo/vite.config.mts`                           | 3 files, 9 tests passed (4 new)                             |
| `npx vitest run --config libs/site/cart/ui/vite.config.mts`                            | 11 files, 74 tests passed (37 new, incl. 22 contrast pairs) |
| `npx vitest run --config libs/site/cart/feature/vite.config.mts`                       | 23 files, 125 tests passed (42 new)                         |
| `npx vitest run --config libs/site/core/shell/vite.config.mts`                         | 26 tests passed (entry links in header, phone menu, footer) |
| `npx vitest run --config libs/site/content/{model,ui,feature}/vite.config.mts`         | 49 / 145 / 65 tests passed (wholesale call to action)       |
| `npx tsc -p libs/site/{cart/*,core/shell,content/*}/tsconfig.{lib,spec}.json --noEmit` | passed                                                      |
| `npx eslint .` in every changed library; app route and E2E file                        | passed                                                      |
| `npm run architecture:structure`                                                       | passed, 0 known deviations                                  |
| `npm run architecture:boundaries`                                                      | passed for 175 projects                                     |
| `node tools/docs/check-markdown.mjs`                                                   | 847+ Markdown files valid                                   |

Not run: the E2E spec `apps/stack-e2e/src/site/order-calculator.spec.ts` (needs the full stack; CI), the production build, Lighthouse, and any browser, visual or print check (need the owner's separate consent). `tsc -p apps/site/tsconfig.json` reports only the pre-existing `PageProps`/`LayoutProps` errors that need `next typegen`; the new route adds none.
