# 006 — Delivery date at checkout

- **Application:** Admin React (`apps/admin`); Mobile and the site are out of scope and send no date.
- **Status:** implemented 2026-12-28 (branch `feat/order-delivery-date-employee`).
- **Backend:** KedrStore spec sales/011: `createAdminWorkspaceOrder` takes an optional `deliveryDate`, `getAdminWorkspaceOrderById` returns it; 1C puts it in «Дата дост.».
- **Source:** owner request 2026-12-28.

## Product rules

- **R-001.** «Підсумок» on the checkout has «Дата доставки» above the comment: a calendar, not free text. It is optional and starts empty for every order; the cross clears it.
- **R-002.** A day before today cannot be picked. While a typed date is in the past or incomplete, the field says «Вкажіть сьогоднішню або пізнішу дату.», and «Оформити» is locked with «Перевірте дату доставки.».
- **R-003.** The date goes as `YYYY-MM-DD`, without a time. A split checkout gives both orders the same date. Changing the date makes a new `Idempotency-Key`.
- **R-004.** Order details show «Дата доставки» in the «Документ» card only when the order has one. A draft does not keep the date.

## Acceptance scenarios

| ID         | Scenario                                                                        | Tests                                                      |
| ---------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| **SC-001** | A chosen day is sent as `YYYY-MM-DD`; without a choice the request has no date. | `delivery-date-field.spec.tsx`, `new-order-page.spec.tsx`  |
| **SC-002** | A past day shows the message and locks the order.                               | `delivery-date-field.spec.tsx`, `checkout-blocker.spec.ts` |
| **SC-003** | Order details show the date.                                                    | `order-document-view.spec.tsx`, `orders.mapper.spec.ts`    |

## File map

| Path                                                                            | State  | Responsibility                      |
| ------------------------------------------------------------------------------- | ------ | ----------------------------------- |
| `libs/admin/orders/ui/src/forms/checkout/delivery-date-field.tsx`               | New    | The calendar field and its check    |
| `libs/admin/orders/ui/src/forms/checkout/checkout-summary.tsx`                  | Change | Places the field above the comment  |
| `libs/admin/orders/ui/src/details/order-document-view.tsx`                      | Change | The date in «Документ»              |
| `libs/admin/orders/feature/src/hooks/editor/{use-submit-order,use-checkout}.ts` | Change | Keeps the date and sends it         |
| `libs/admin/orders/feature/src/model/checkout-blocker.ts`                       | Change | Why the order is locked             |
| `libs/admin/orders/{model,data-access}/src/**`                                  | Change | `deliveryDate` in the model and API |

## Audit (2026-12-28)

No open findings. One request with one key per attempt, and a changed date changes the key; the submit keeps its pending lock; the field, the lock reason and the request each have their own file; every folder and file is within the limits (`architecture:structure`). No new hot path: the page makes no extra request.
