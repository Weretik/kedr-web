import { inCurrencyLabel } from '@admin/shared/money';

import type { CheckoutResult } from '@admin/orders/model';

/** The notice after a checkout: one order by number, or both orders with their currency. */
export function checkoutNotice(result: CheckoutResult): string {
  if (result.orders.length === 1) return `Замовлення ${result.orders[0].orderNumber} оформлено.`;
  const named = result.orders.map(
    (order) => `${order.orderNumber} ${inCurrencyLabel(order.currency).toLowerCase()}`,
  );
  return `Оформлено ${result.orders.length} замовлення: ${named.join(' і ')}.`;
}
