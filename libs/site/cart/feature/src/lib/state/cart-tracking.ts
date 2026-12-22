import { addToCartEvent, purchaseEvent, sendAnalyticsEvent } from '@site/shared/analytics';

import type { CartLine, CartPurchaseInput, CheckoutResult } from '@site/cart/model';

/** Call only after the basket accepted the product: a successful addition means it has a price. */
export function trackAddedToCart(input: CartPurchaseInput, quantity: number): void {
  const item = { id: input.productId, name: input.title, price: input.unitPrice! };
  sendAnalyticsEvent(addToCartEvent(item, quantity));
}

/** A created order is counted as a purchase; other answers are not. */
export function trackSentOrder(
  result: CheckoutResult,
  lines: readonly CartLine[],
  total: number,
): void {
  if (result.kind !== 'created') return;
  const items = lines.map(({ variantId, quantity, snapshot }) => ({
    id: variantId,
    name: snapshot.title,
    price: snapshot.unitPrice,
    quantity,
  }));
  sendAnalyticsEvent(purchaseEvent(result.orderId, items, total));
}
