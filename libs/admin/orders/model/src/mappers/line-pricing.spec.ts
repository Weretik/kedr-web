import { priceLine } from './line-pricing';

import type { LinePriceSources } from './line-pricing';
import type { CustomerPrice, OrderQuote } from '../entities/orders-model';

const catalog = new Map([
  [
    'P1',
    { productId: 'P1', productName: 'Ручка', unitPrice: 485, stock: 40, categoryName: 'Ручки' },
  ],
]);
const noType = { priceTypeId: null, priceTypeName: null, priceTypeRuleCategoryId: null };
const price = (unitPrice: number | null, currency: 'UAH' | 'USD' | null): CustomerPrice => ({
  unitPrice,
  currency,
  ...noType,
});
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
      priceTypeId: 4,
      priceTypeName: '*ОПТ $',
      priceTypeRuleCategoryId: 10,
    },
  ],
  totals: [{ currency: 'USD', amount: 25, adjustmentAmount: 0 }],
  quoteFingerprint: 'F',
};

describe('priceLine', () => {
  it('names the category and the price type that priced the line, and the rule that chose it', () => {
    expect(priceLine({ productId: 'P1', quantity: 2 }, sources({ quote }))).toMatchObject({
      categoryName: 'Ручки',
      priceType: { id: 4, name: '*ОПТ $', ruleCategoryId: 10 },
    });
  });

  it('names the customer price type of a product without a price, and none for retail prices', () => {
    const customerPrices = {
      P1: {
        unitPrice: null,
        currency: null,
        priceTypeId: 2,
        priceTypeName: 'ОПТ ГРН',
        priceTypeRuleCategoryId: null,
      },
    };
    expect(priceLine({ productId: 'P1', quantity: 1 }, sources({ customerPrices }))).toMatchObject({
      noPrice: true,
      priceType: { id: 2, name: 'ОПТ ГРН', ruleCategoryId: null },
    });
    expect(
      priceLine({ productId: 'P1', quantity: 1 }, sources({ hasCustomer: false, customerPrices })),
    ).toMatchObject({ retail: true, priceType: null });
  });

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
        sources({ customerPrices: { P1: price(18.9, 'USD') } }),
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
      sources({ customerPrices: { P1: price(null, null) } }),
    );
    expect(line).toMatchObject({ currency: null, lineAmount: null, noPrice: true });
    expect(priceLine({ productId: 'P1', quantity: 1 }, sources()).noPrice).toBe(false);
  });

  it('explains a discount below one unit of the line currency', () => {
    expect(
      priceLine(
        { productId: 'P1', quantity: 1, priceAdjustment: -18.4 },
        sources({ customerPrices: { P1: price(18.9, 'USD') } }),
      ).issue,
    ).toMatch(/щонайменше 1,00\s\$/);
  });
});
