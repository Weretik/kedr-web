import { priceLine } from './line-pricing';

import type { LinePriceSources } from './line-pricing';
import type { OrderQuote } from '../entities/orders-model';

const catalog = new Map([
  ['P1', { productId: 'P1', productName: 'Ручка', unitPrice: 485, stock: 40 }],
]);
const sources = (change: Partial<LinePriceSources> = {}): LinePriceSources => ({
  quote: null,
  hasCustomer: true,
  catalog,
  ...change,
});
const quote: OrderQuote = {
  counterpartyId: 'C1',
  lines: [
    {
      productId: 'P1',
      productName: 'Ручка для клієнта',
      quantity: 2,
      unitPrice: 12.5,
      lineAmount: 25,
      baseUnitPrice: 12.5,
      priceAdjustment: 0,
      currency: 'USD',
    },
  ],
  totals: [{ currency: 'USD', amount: 25, adjustmentAmount: 0 }],
  quoteFingerprint: 'F',
};

describe('priceLine', () => {
  it('takes the price and currency of the current quote first', () => {
    expect(priceLine({ productId: 'P1', quantity: 2 }, sources({ quote }))).toMatchObject({
      productName: 'Ручка для клієнта',
      unitPrice: 12.5,
      lineAmount: 25,
      currency: 'USD',
      stock: 40,
      noPrice: false,
    });
  });

  it('uses the customer price in its currency before a quote, with the adjustment applied', () => {
    expect(
      priceLine(
        { productId: 'P1', quantity: 2, priceAdjustment: -0.5 },
        sources({ customerPrices: { P1: { unitPrice: 18.9, currency: 'USD' } } }),
      ),
    ).toMatchObject({ baseUnitPrice: 18.9, unitPrice: 18.4, lineAmount: 36.8, currency: 'USD' });
  });

  it('shows the retail price in hryvnias until a customer is chosen', () => {
    expect(
      priceLine({ productId: 'P1', quantity: 1 }, sources({ hasCustomer: false })),
    ).toMatchObject({ baseUnitPrice: 485, currency: 'UAH', retail: true });
  });

  it('marks a line the customer has no price for, once the prices are known', () => {
    const line = priceLine(
      { productId: 'P1', quantity: 1 },
      sources({ customerPrices: { P1: { unitPrice: null, currency: null } } }),
    );
    expect(line).toMatchObject({ currency: null, lineAmount: null, noPrice: true });
    expect(priceLine({ productId: 'P1', quantity: 1 }, sources()).noPrice).toBe(false);
  });

  it('explains a discount below one unit of the line currency', () => {
    expect(
      priceLine(
        { productId: 'P1', quantity: 1, priceAdjustment: -18.4 },
        sources({ customerPrices: { P1: { unitPrice: 18.9, currency: 'USD' } } }),
      ).issue,
    ).toMatch(/щонайменше 1,00\s\$/);
  });
});
