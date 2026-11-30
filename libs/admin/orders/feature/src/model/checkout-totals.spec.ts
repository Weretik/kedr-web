import { checkoutTotals } from './checkout-totals';

import type { LinePricing, OrderQuote } from '@admin/orders/model';

const line = (productId: string, change: Partial<LinePricing>): LinePricing => ({
  productId,
  productName: productId,
  quantity: 1,
  priceAdjustment: 0,
  baseUnitPrice: 10,
  unitPrice: 10,
  lineAmount: 10,
  currency: 'UAH',
  retail: false,
  noPrice: false,
  stock: null,
  issue: null,
  categoryName: null,
  priceType: null,
  ...change,
});

describe('checkoutTotals', () => {
  it('estimates a total per currency from the lines until the quote arrives', () => {
    expect(
      checkoutTotals(null, [
        line('a', { lineAmount: 10, priceAdjustment: -1 }),
        line('b', { currency: 'USD', lineAmount: 2.5 }),
        line('c', { currency: null, lineAmount: null, noPrice: true }),
      ]),
    ).toEqual({
      preliminary: true,
      totals: [
        { currency: 'UAH', amount: 10, adjustmentAmount: -1, lineCount: 1 },
        { currency: 'USD', amount: 2.5, adjustmentAmount: 0, lineCount: 1 },
      ],
    });
  });

  it('takes the confirmed totals of the quote with the line count of each currency', () => {
    const quote = {
      totals: [
        { currency: 'UAH', amount: 300, adjustmentAmount: 0 },
        { currency: 'USD', amount: 12, adjustmentAmount: -1 },
      ],
      lines: [{ currency: 'UAH' }, { currency: 'UAH' }, { currency: 'USD' }],
    } as unknown as OrderQuote;

    expect(checkoutTotals(quote, [])).toEqual({
      preliminary: false,
      totals: [
        { currency: 'UAH', amount: 300, adjustmentAmount: 0, lineCount: 2 },
        { currency: 'USD', amount: 12, adjustmentAmount: -1, lineCount: 1 },
      ],
    });
  });
});
