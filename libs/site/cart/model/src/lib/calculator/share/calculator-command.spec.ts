import { buildCalculatorCommand } from './calculator-command';

import type { CalculatorLine } from '../lines/calculator-types';

const product = (code: number, unitPrice: number | null) => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice,
  inStock: true,
});

describe('calculator order command', () => {
  const lines: CalculatorLine[] = [
    { entry: { code: 1, quantity: 2 }, product: product(1, 96.5), status: 'orderable' },
    { entry: { code: 2, quantity: 1 }, product: product(2, null), status: 'no-price' },
    { entry: { code: 3, quantity: 4 }, product: null, status: 'not-public' },
  ];

  it('sends only orderable lines with their current price', () => {
    const result = buildCalculatorCommand(
      { firstName: 'Олег', phone: '+38 (067) 123-45-67' },
      lines,
    );
    expect(result).toEqual({
      ok: true,
      command: {
        firstName: 'Олег',
        phone: '+38 (067) 123-45-67',
        lines: [{ productId: '1', title: 'P1', unitPrice: 96.5, quantity: 2 }],
      },
    });
  });

  it('uses the cart contact rules', () => {
    const result = buildCalculatorCommand({ firstName: 'Ю', phone: '+38 (067) 12' }, lines);
    expect(result.ok).toBe(false);
    if (!result.ok)
      expect(result.fieldErrors).toEqual({ firstName: ['too-short'], phone: ['invalid-phone'] });
  });

  it('reports a calculation with nothing to order', () => {
    const result = buildCalculatorCommand(
      { firstName: 'Олег', phone: '+38 (067) 123-45-67' },
      lines.slice(1),
    );
    expect(result).toMatchObject({ ok: false, issues: ['empty-cart'] });
  });
});
