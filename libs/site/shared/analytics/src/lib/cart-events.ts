import type { AnalyticsEvent } from './send-analytics-event';

/** Goods as GA4 counts them; site prices are in hryvnia. */
export type AnalyticsItem = { id: string; name: string; price: number; quantity: number };

const CURRENCY = 'UAH';

const gaItem = ({ id, name, price, quantity }: AnalyticsItem) => ({
  item_id: id,
  item_name: name,
  price,
  quantity,
});

export function addToCartEvent(
  item: Omit<AnalyticsItem, 'quantity'>,
  quantity: number,
): AnalyticsEvent {
  return {
    name: 'add_to_cart',
    params: {
      currency: CURRENCY,
      value: item.price * quantity,
      items: [gaItem({ ...item, quantity })],
    },
  };
}

/** A sent order. GA4 drops a repeat with the same `transaction_id`. */
export function purchaseEvent(
  orderId: string,
  items: readonly AnalyticsItem[],
  value: number,
): AnalyticsEvent {
  return {
    name: 'purchase',
    params: { transaction_id: orderId, currency: CURRENCY, value, items: items.map(gaItem) },
  };
}
