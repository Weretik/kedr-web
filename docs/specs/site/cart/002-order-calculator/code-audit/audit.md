# Order calculator delivery audit · 2026-12-12

## Scope and baseline

Reviewed the implementation against concept commit aba996ee, Site architecture, delivery rules, code organization, contract and idempotency standards. Scope includes the localized route, cart entry, shell language links, crawler exclusions, calculator libraries and boundary fixtures. No backend, deployment, shared cart state or contract changes.

## Findings and corrections

| ID    | Evidence and resolution                                                                                                                                             | Result                                              |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| AF-01 | Three rejected cross-domain reads. Added only cart feature to catalog model, catalog data-access and product data-access. Negative fixtures retain the UI boundary. | Verified                                            |
| AF-02 | A quota failure let a stale stored draft displace the newer in-memory worksheet on remount. The adapter now retains unsaved pairs for the current document.         | Verified by draft-storage.spec.ts                   |
| AF-03 | Language links on a private route lacked nofollow. LocaleSwitch now covers the localized calculator and existing checkout.                                          | Verified by locale-switch and cart-slots            |
| AF-04 | The shell skip link was parsed as a malformed worksheet. Ignore the content anchor and suppress fragment-driven restores while in checkout.                         | Verified for the skip link by use-worksheet.spec.ts |
| AF-05 | Paste correction required finding the line again. Preserve original numbering after partial acceptance and focus the offending selection.                           | Verified by import-review and use-worksheet         |

## Responsibilities and integration

The [actual tree](../../../../../features/site/order-calculator.md) retains the planned owners. Search moved into a dedicated editor hook. Bounded group processing has its own resolve-list helper. Share and print controls are separate from totals. Worksheet, print, line and rail styles are split for maintainability. Locale switch changed only for private link metadata. No new dependency, folder exception, second checkout transport or feature-to-feature import.

Catalog reads use validated Server Functions, concrete products and existing server-only loaders. The browser never provides an API URL. A separate worksheet commits only eligible additions, rechecks restored rows and requires renewed review on a changed price. The existing order action validates the command. A pending lock precedes submission and uncertain retries reuse the key in memory. Shared pairs contain no contacts. Copied URLs remain visible to recipients and page scripts. Cached prices and availability are estimates.

Reviewed both dictionaries, dark overrides, keyboard search, error focus, touch controls, 1080/720/350 px container rules and the print table. The ordinary shell remains in place as described in the concept. The receipt uses the submitted total. The browser print action is available from the list. Print CSS hides shell, inputs and actions, restores the quantity and repeats table headers.

## Evidence and limits

See [TS-08](../tasks/TS-08.md) and [SEO](../verification/seo-verification.md). Focused tests include an integration path through partial input handling, order confirmation and preservation of the normal basket using controlled boundaries. Source checks do not prove physical print pagination, real network timing, actual screen-reader output or production layout. No live order or deployment.
