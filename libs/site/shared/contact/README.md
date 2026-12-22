# site-shared-contact

Contact actions for `apps/site`.

- `ContactDialogLink` — a call link: it dials on a phone, and on a computer opens a small window with the number, a copy button, Telegram and Viber links, and opening hours (without JavaScript it stays a `tel:` link).
- `formatStoreHours` — the shop opening hours as short text lines (`Пн–Пт 9:00–16:00`).
- `PhoneNumber` — a phone number that a computer user opens with a click (counted as `show_phone`); phones see it in full. Its styles are in `apps/site/src/app/global.css`.
