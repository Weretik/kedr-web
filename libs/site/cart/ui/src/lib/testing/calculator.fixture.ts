import type { CalculatorLine, CalculatorProduct, CalculatorTotals } from '@site/cart/model';

export const calculatorProduct = (
  code: number,
  extra: Partial<CalculatorProduct> = {},
): CalculatorProduct => ({
  code,
  title: `Ручка ${code}`,
  slug: `ruchka-${code}`,
  unitPrice: 100,
  inStock: true,
  ...extra,
});

export const calculatorLine = (
  code: number,
  extra: Partial<CalculatorLine> = {},
): CalculatorLine => ({
  entry: { code, quantity: 2 },
  product: calculatorProduct(code),
  status: 'orderable',
  ...extra,
});

export const calculatorTotals = (extra: Partial<CalculatorTotals> = {}): CalculatorTotals => ({
  positions: 1,
  orderablePositions: 1,
  units: 2,
  total: 200,
  blockedPositions: 0,
  ...extra,
});
