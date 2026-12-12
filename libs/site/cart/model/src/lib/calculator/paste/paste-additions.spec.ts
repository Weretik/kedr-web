import { pasteAdditions } from './paste-additions';

import type { PasteOutcome } from './paste-outcomes';
import type { CalculatorProduct } from '../lines/calculator-types';

const product = (code: number): CalculatorProduct => ({
  code,
  title: `P${code}`,
  slug: `p${code}`,
  unitPrice: 1,
  inStock: true,
});

describe('paste additions', () => {
  const outcomes: PasteOutcome[] = [
    { kind: 'recognised', lineNumber: 1, raw: '1 2', product: product(1), quantity: 2 },
    { kind: 'recognised-unavailable', lineNumber: 2, raw: '2', product: product(2), quantity: 1 },
    {
      kind: 'ambiguous',
      lineNumber: 3,
      raw: 'ручка 4',
      quantity: 4,
      choices: [product(7), product(8)],
    },
    { kind: 'not-found', lineNumber: 4, raw: '99' },
  ];

  it('adds recognised lines, unavailable ones included, and chosen ambiguous ones', () => {
    expect(pasteAdditions(outcomes, { 3: 8 }, new Set()).entries).toEqual([
      { code: 1, quantity: 2 },
      { code: 2, quantity: 1 },
      { code: 8, quantity: 4 },
    ]);
  });

  it('leaves out skipped lines and ambiguous lines without a choice', () => {
    const { entries, products } = pasteAdditions(outcomes, {}, new Set([2]));
    expect(entries).toEqual([{ code: 1, quantity: 2 }]);
    expect(products.map((item) => item.code)).toEqual([1]);
  });
});
