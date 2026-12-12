import { buildCalculatorLines } from './calculator-lines';

import type { CalculatorProduct } from './calculator-types';

const product = (code: number, extra: Partial<CalculatorProduct> = {}): CalculatorProduct => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice: 10,
  inStock: true,
  ...extra,
});
const mode = (item: CalculatorProduct) =>
  !item.inStock ? 'request-stock' : item.unitPrice ? 'cart' : 'request-price';

describe('calculator lines', () => {
  it('joins entries with their lookups in entry order', () => {
    const lines = buildCalculatorLines(
      [
        { code: 1, quantity: 2 },
        { code: 2, quantity: 1 },
        { code: 3, quantity: 1 },
        { code: 4, quantity: 1 },
      ],
      {
        1: { state: 'found', product: product(1) },
        2: { state: 'found', product: product(2, { inStock: false }) },
        3: { state: 'missing' },
      },
      mode,
      {},
    );
    expect(lines.map((line) => [line.entry.code, line.status, line.product?.code ?? null])).toEqual(
      [
        [1, 'orderable', 1],
        [2, 'out-of-stock', 2],
        [3, 'not-public', null],
        [4, 'loading', null],
      ],
    );
  });

  it('keeps the remembered price only when it differs from the current one', () => {
    const lookups = {
      1: { state: 'found' as const, product: product(1, { unitPrice: 12 }) },
      2: { state: 'found' as const, product: product(2, { unitPrice: 10 }) },
    };
    const lines = buildCalculatorLines(
      [
        { code: 1, quantity: 1 },
        { code: 2, quantity: 1 },
      ],
      lookups,
      mode,
      { 1: 10, 2: 10 },
    );
    expect(lines[0].previousUnitPrice).toBe(10);
    expect(lines[1]).not.toHaveProperty('previousUnitPrice');
  });
});
