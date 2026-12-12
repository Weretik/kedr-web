# Design concept «Накладна» — screens

Rendered from the [interactive mockup](../concept.html) with Playwright (desktop 1440 px full page, phone 390×844 viewport at 2×). Products, codes and prices are illustrative. The site header and footer are drawn simplified and are **not** changed by the feature, except the new links marked «нове посилання».

## 1. Empty page

First visit: how-to, list examples with «Вставити приклад», toolbar disabled, zero summary, send disabled.

| Desktop · light                                           | Desktop · dark                                          |
| --------------------------------------------------------- | ------------------------------------------------------- |
| ![1. Empty page, desktop, light](empty-desktop-light.png) | ![1. Empty page, desktop, dark](empty-desktop-dark.png) |

| Phone · light                                         | Phone · dark                                        |
| ----------------------------------------------------- | --------------------------------------------------- |
| ![1. Empty page, phone, light](empty-phone-light.png) | ![1. Empty page, phone, dark](empty-phone-dark.png) |

## 2. Filled calculation with a long list

23 lines; search open with the marked exact code; merged line, «Ціна змінилась», out of stock, no price, no longer sold; undo toast; sticky summary on desktop, bottom bar on a phone.

| Desktop · light                                                                     | Desktop · dark                                                                    |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![2. Filled calculation with a long list, desktop, light](filled-desktop-light.png) | ![2. Filled calculation with a long list, desktop, dark](filled-desktop-dark.png) |

| Phone · light                                                                   | Phone · dark                                                                  |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| ![2. Filled calculation with a long list, phone, light](filled-phone-light.png) | ![2. Filled calculation with a long list, phone, dark](filled-phone-dark.png) |

Phone, scrolled down the long list:

| Phone · light                                                        | Phone · dark                                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![Long list scrolled, phone, light](filled-phone-scrolled-light.png) | ![Long list scrolled, phone, dark](filled-phone-scrolled-dark.png) |

Russian version:

![Filled calculation in Russian, desktop, light](filled-desktop-light-ru.png)

## 3. Pasted list with problems

14 pasted lines in mixed forms; result grouped: recognised, ambiguous with choices, not found and bad quantity editable in place, quantity assumed, duplicate merged, unavailable; «Додати 11 позицій».

| Desktop · light                                                          | Desktop · dark                                                         |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![3. Pasted list with problems, desktop, light](paste-desktop-light.png) | ![3. Pasted list with problems, desktop, dark](paste-desktop-dark.png) |

| Phone · light                                                        | Phone · dark                                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![3. Pasted list with problems, phone, light](paste-phone-light.png) | ![3. Pasted list with problems, phone, dark](paste-phone-dark.png) |

## 4. Sending

Button «Надсилаємо…», lines and fields locked, second press ignored. On a phone the form is a bottom sheet over the list.

| Desktop · light                                          | Desktop · dark                                         |
| -------------------------------------------------------- | ------------------------------------------------------ |
| ![4. Sending, desktop, light](sending-desktop-light.png) | ![4. Sending, desktop, dark](sending-desktop-dark.png) |

| Phone · light                                        | Phone · dark                                       |
| ---------------------------------------------------- | -------------------------------------------------- |
| ![4. Sending, phone, light](sending-phone-light.png) | ![4. Sending, phone, dark](sending-phone-dark.png) |

## 5. Successful order

Short order number, sent total and positions, what happens next, print and «Новий розрахунок».

| Desktop · light                                                   | Desktop · dark                                                  |
| ----------------------------------------------------------------- | --------------------------------------------------------------- |
| ![5. Successful order, desktop, light](success-desktop-light.png) | ![5. Successful order, desktop, dark](success-desktop-dark.png) |

| Phone · light                                                 | Phone · dark                                                |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| ![5. Successful order, phone, light](success-phone-light.png) | ![5. Successful order, phone, dark](success-phone-dark.png) |

## 6. Error: uncertain result

Network/timeout/5xx: the order may have arrived; manager phone; «Спробувати ще раз» repeats with the same idempotency key.

| Desktop · light                                                        | Desktop · dark                                                       |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ![6. Error: uncertain result, desktop, light](error-desktop-light.png) | ![6. Error: uncertain result, desktop, dark](error-desktop-dark.png) |

| Phone · light                                                      | Phone · dark                                                     |
| ------------------------------------------------------------------ | ---------------------------------------------------------------- |
| ![6. Error: uncertain result, phone, light](error-phone-light.png) | ![6. Error: uncertain result, phone, dark](error-phone-dark.png) |

## 7. Error: invalid contacts

Errors next to the fields; nothing sent; everything kept.

| Desktop · light                                                          | Desktop · dark                                                         |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| ![7. Error: invalid contacts, desktop, light](invalid-desktop-light.png) | ![7. Error: invalid contacts, desktop, dark](invalid-desktop-dark.png) |

| Phone · light                                                        | Phone · dark                                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![7. Error: invalid contacts, phone, light](invalid-phone-light.png) | ![7. Error: invalid contacts, phone, dark](invalid-phone-dark.png) |

## 8. Opened from a shared link

Banner with «Повернути мій розрахунок»; prices refreshed.

| Desktop · light                                                           | Desktop · dark                                                          |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![8. Opened from a shared link, desktop, light](shared-desktop-light.png) | ![8. Opened from a shared link, desktop, dark](shared-desktop-dark.png) |

| Phone · light                                                         | Phone · dark                                                        |
| --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| ![8. Opened from a shared link, phone, light](shared-phone-light.png) | ![8. Opened from a shared link, phone, dark](shared-phone-dark.png) |

## 9. Print / PDF (A4)

Browser print without site chrome: company and phone, date and address of the page, lines, totals, unavailable lines separately, «не є рахунком».

![Print layout A4](print-a4-light.png)
