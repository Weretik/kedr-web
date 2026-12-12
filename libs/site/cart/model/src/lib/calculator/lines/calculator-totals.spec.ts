import { getCalculatorTotals } from './calculator-totals';

import type { CalculatorLine } from './calculator-types';

const product = (code: number, unitPrice: number | null, inStock = true) => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice,
  inStock,
});

describe('calculator totals', () => {
  it('counts only orderable lines in units and total, rounded to kopiyky', () => {
    const lines: CalculatorLine[] = [
      { entry: { code: 1, quantity: 3 }, product: product(1, 96.5), status: 'orderable' },
      { entry: { code: 2, quantity: 2 }, product: product(2, 0.1), status: 'orderable' },
      { entry: { code: 3, quantity: 4 }, product: product(3, 100, false), status: 'out-of-stock' },
      { entry: { code: 4, quantity: 1 }, product: null, status: 'not-public' },
      { entry: { code: 5, quantity: 1 }, product: null, status: 'loading' },
    ];

    expect(getCalculatorTotals(lines)).toEqual({
      positions: 5,
      orderablePositions: 2,
      units: 5,
      total: 289.7,
      blockedPositions: 2,
    });
  });
});
