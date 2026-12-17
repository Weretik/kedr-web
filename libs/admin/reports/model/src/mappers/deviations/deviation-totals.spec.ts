import { describe, expect, it } from 'vitest';

import { deviationTabTotals, formatPositions } from './deviation-totals';

import type { DeviationRow, SalesDeviations } from '../../entities/sales/sales-deviations';

const row = (difference: number, current = 10): DeviationRow => ({
  key: String(difference),
  name: 'x',
  code: null,
  currency: 'USD',
  usual: current - difference,
  current,
  difference,
  differencePercent: null,
  monthsSold: 3,
  stockOut: false,
  mean: 90,
});

describe('deviationTabTotals', () => {
  it('counts each tab and sums its money', () => {
    const report = {
      sagging: [row(-100), row(-50)],
      overNorm: [row(30)],
      rare: [row(0, 7), row(0, 3)],
      rareTotal: 12,
    } as SalesDeviations;

    expect(deviationTabTotals(report)).toEqual([
      { kind: 'sagging', count: 2, amount: -150 },
      { kind: 'overNorm', count: 1, amount: 30 },
      { kind: 'rare', count: 12, amount: 10 },
    ]);
  });
});

describe('formatPositions', () => {
  it('agrees the word with the number', () => {
    expect(formatPositions(1)).toBe('1 позиція');
    expect(formatPositions(284)).toBe('284 позиції');
    expect(formatPositions(58)).toBe('58 позицій');
    expect(formatPositions(11)).toBe('11 позицій');
  });
});
