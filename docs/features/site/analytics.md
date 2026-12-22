# Click analytics and hidden phone number

**Status:** implemented. **Routes:** every `/uk` and `/ru` page. [SDD](../../specs/site/shell/002-click-analytics/README.md). GA4 is connected by the admin [«Налаштування SEO сайту»](../admin/seo-settings.md); without an id nothing is sent.

## Events

| Event            | When                                                                       |
| ---------------- | -------------------------------------------------------------------------- |
| `show_phone`     | a computer user opens a hidden phone number                                |
| `click_phone`    | a `tel:` link is used (a phone dials; a computer opens the contact window) |
| `copy_phone`     | a copy-number button                                                       |
| `click_telegram` | a `t.me` link (not a share link)                                           |
| `click_viber`    | a `viber:` link                                                            |
| `click_email`    | a `mailto:` link                                                           |
| `click_map`      | a Google Maps link                                                         |
| `add_to_cart`    | the basket accepted a product (value in UAH)                               |
| `purchase`       | the server created the order (`transaction_id` = order id)                 |

No event carries the buyer's name, phone or comment. GA4 counts actions, not people: `show_phone` and `click_phone` are not proof of a call.

## Hidden number

`PhoneNumber` of `@site/shared/contact` renders the full number and an empty element with its start. [global.css](../../../apps/site/src/app/global.css) shows the hidden form only with a mouse or touchpad (`pointer: fine`) and scripts on; phones and browsers without scripts see the full number. One click opens every number until the page is reloaded. The full number stays in the HTML, in `tel:` links, in JSON-LD, in the contact window and in the legal document texts.

## Structure

```mermaid
flowchart LR
  Layout["[locale]/layout"] --> Tracker["ContactClickTracker"]
  Pages["header, footer, pages"] --> Number["shared/contact: PhoneNumber"]
  Cart["cart/feature: client store"] --> Events["shared/analytics"]
  Tracker --> Events
  Number --> Events
  Events --> Gtag["window.gtag from SiteAnalytics"]
```

```text
libs/site/shared/analytics/src/lib/        # events, one listener for contact clicks, the gtag call
libs/site/shared/contact/src/lib/phone-number/  # the number that opens on a click
libs/site/cart/feature/src/lib/state/cart-tracking.ts  # basket rows -> events
```

A new copy-number button gets `data-analytics-event="copy_phone"`; a new visible phone number uses `PhoneNumber`.

## Tests

- `npx nx run site-shared-analytics:vite:test -- --run` — event names, tracker, cart events.
- `npx nx run site-shared-contact:vite:test -- --run` — hidden number.
- `npx nx run site-cart-feature:vite:test -- --run` — cart tracking.
