# A parts worksheet for Class Kedr

Start with the [long list](#filled-worksheet). Each plate pairs a 1220 × 844 desktop viewport with a 390 × 844 phone. Open the PNG at full size to inspect it. The samples use illustrative Ukrainian content and synthetic amounts. Site chrome is abbreviated to show the landmarks. Retain the existing header, theme and locale controls, cart and footer in production. Only the drawer gains an entry. No global restyling.

## Design decisions

A buyer working down a supplier list checks three things repeatedly — article, quantity and extended price. A ruled worksheet keeps these columns aligned. Repeating catalog photos and model cards would put fewer articles on screen and obscure the distinction between model and orderable variant. The pine summary and pale lime action reserve strong contrast for the running amount and the next step. A floating basket count alone would hide the amount.

Use scoped surface colors #F2F5F0 / #151C1B and paper #FFFFFF / #1C2624. The summary uses #103D35 / #21483E with #C2F59A emphasis. Follow [site typography](../../../../../standards/site/design-system.md) with Onest, tabular numerals and JetBrains Mono for codes. Static plates approximate type and icons. Keep stock and error text visible independently of color.

At 1080 px of available content use a 318 px sticky rail. Below that use a bottom summary with safe-area padding and reserve its full measured height. Below 720 px stack each row with a separate stepper and extended price. Wrap long names and let actions wrap at 320 px. Keep a minimum 44 px touch target, labeled removal, visible keyboard focus, arrow/Enter/Escape search navigation, polite status and error summary focus. Restore focus after paste review. Respect reduced motion.

The paste preview separates proposed rows from committed totals. Silent partial import could leave a shop short of parts. A single explicit confirmation adds ready lines and keeps problems visible. Checkout replaces the editor in place so a manager receives exactly the reviewed items. Merging into the existing cart could mix two jobs.

## Empty

The primary action focuses search. Empty share and print controls are inactive. The example can be typed or pasted.

![empty on desktop and phone in light mode](screens/empty-light.png)

![empty on desktop and phone in dark mode](screens/empty-dark.png)

## Filled worksheet

Twelve positions total 135 units and 25 582 UAH. The viewport shows the start of the scrollable list. Keep quantity directly editable.

![list on desktop and phone in light mode](screens/list-light.png)

![list on desktop and phone in dark mode](screens/list-dark.png)

## Paste review

One ready row, one missing code, one ambiguous quantity and one unavailable item. The running total still describes the committed list.

![paste on desktop and phone in light mode](screens/paste-light.png)

![paste on desktop and phone in dark mode](screens/paste-dark.png)

## Sending

The action and contacts are locked. The amount remains visible.

![sending on desktop and phone in light mode](screens/sending-light.png)

![sending on desktop and phone in dark mode](screens/sending-dark.png)

## Receipt

The confirmed short reference replaces the form. The buyer can start a clean calculation.

![receipt on desktop and phone in light mode](screens/receipt-light.png)

![receipt on desktop and phone in dark mode](screens/receipt-dark.png)

## Uncertain outcome

Preserve the entered details. Explain why the buyer should check with the manager before retrying.

![error on desktop and phone in light mode](screens/error-light.png)

![error on desktop and phone in dark mode](screens/error-dark.png)
