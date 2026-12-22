# site-shared-analytics

GA4 events of `apps/site`. Events are sent only when the admin saved a Google Analytics id.

- `ContactClickTracker` — one listener for contact links (phone, Telegram, Viber, email, map) and for buttons with `data-analytics-event`.
- `addToCartEvent`, `purchaseEvent` — cart events; never any data of the buyer.
- `sendAnalyticsEvent` — the only call of `gtag`.
