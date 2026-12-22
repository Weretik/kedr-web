# Click analytics and hidden phone number

Date: 2026-12-22. Status: implemented. The owner wants to see in Google Analytics what buyers click, above all how many want the phone number. Decided by the owner: hide the number on computers behind «Показати номер», keep it on phones; no cookie consent banner (the privacy policy already names cookies and Google Analytics).

## Requirements and acceptance

- R-001 / SC-001: Given an id of GA4 is saved, when a buyer uses a phone, Telegram, Viber, email or map link or a copy-number button, then one event of that kind is sent.
- R-002 / SC-002: Given a mouse or touchpad and scripts on, then a phone number on the site shows its start and «Показати номер» (header: «Показати», Russian pages: in Russian). When the buyer clicks it, then every number opens, the link around it is not followed and `show_phone` is sent once.
- R-003 / SC-003: Given a phone or a browser without scripts, then the full number shows and one tap calls.
- R-004 / SC-004: When a product goes into the basket or the server creates an order, then `add_to_cart` or `purchase` is sent with goods and value, without any data of the buyer.
- R-005 / SC-005: Without an id, or with analytics blocked, nothing is sent and every action works as before.

Legal document texts and the contact window keep the full number. Real calls are not measured (that needs a call-tracking service).

## Design

See the [feature card](../../../../features/site/analytics.md) for events and file roles. New Nx library `site-shared-analytics` (`scope:site`, `scope:site-shared`, `type:util`); no API, route or contract change. The number is hidden by the stylesheet, so the page text and search data do not change.

## Tasks and traceability

| Task   | Covers         | Tests                                                        |
| ------ | -------------- | ------------------------------------------------------------ |
| TS-001 | SC-001, SC-005 | `contact-click*.spec.*`, `send-analytics-event.spec.ts`      |
| TS-002 | SC-002, SC-003 | `phone-number.spec.tsx`, `mask-phone.spec.ts`; CSS by review |
| TS-003 | SC-004         | `cart-events.spec.ts`, `cart-tracking.spec.ts`               |

Browser and visual checks were not run (they need the owner's permission).
