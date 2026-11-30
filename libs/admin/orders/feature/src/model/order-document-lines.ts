import type { OrderRecord, PricedLine } from '@admin/orders/model';

/** Lines of a stored order for the document view: the unit price from the amount, the order's currency. */
export const orderDocumentLines = (order: Pick<OrderRecord, 'currency' | 'lines'>): PricedLine[] =>
  order.lines.map(({ amount, ...line }) => ({
    ...line,
    unitPrice: Math.round((amount / line.quantity) * 100) / 100,
    lineAmount: amount,
    currency: order.currency,
  }));
