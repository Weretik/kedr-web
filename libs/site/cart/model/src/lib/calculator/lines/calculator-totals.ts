import type { CalculatorLine, CalculatorTotals } from './calculator-types';

const BLOCKED = new Set(['out-of-stock', 'no-price', 'not-public']);

/** Units and total count only orderable lines; amounts are summed in kopiyky to avoid float drift. */
export function getCalculatorTotals(lines: readonly CalculatorLine[]): CalculatorTotals {
  let orderablePositions = 0;
  let units = 0;
  let kopiyky = 0;
  let blockedPositions = 0;
  for (const line of lines) {
    if (line.status === 'orderable' && line.product?.unitPrice) {
      orderablePositions += 1;
      units += line.entry.quantity;
      kopiyky += Math.round(line.product.unitPrice * 100) * line.entry.quantity;
    } else if (BLOCKED.has(line.status)) blockedPositions += 1;
  }
  return {
    positions: lines.length,
    orderablePositions,
    units,
    total: kopiyky / 100,
    blockedPositions,
  };
}
