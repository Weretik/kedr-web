import { describe, expect, it } from 'vitest';

import { wholeMonthFactor, wholeMonthReport } from './whole-month-report';

import type { SalesDeviations } from '../../entities/sales/sales-deviations';

const row = {
  key: 'a',
  name: 'A',
  code: null,
  currency: 'USD',
  usual: 16,
  current: 8,
  difference: -8,
  differencePercent: -50,
  monthsSold: 3,
  stockOut: false,
  mean: 90,
};
const report = {
  month: '2026-12-01',
  periodFrom: '2026-12-01',
  periodTo: '2026-12-16',
  isWholeMonth: false,
  sagging: [row],
  overNorm: [],
  rare: [],
} as unknown as SalesDeviations;

describe('wholeMonthReport', () => {
  it('scales a running month to the whole month, percents unchanged', () => {
    expect(wholeMonthFactor(report)).toBeCloseTo(31 / 16);
    const [scaled] = wholeMonthReport(report).sagging;

    expect(scaled?.usual).toBeCloseTo(31);
    expect(scaled?.current).toBeCloseTo(15.5);
    expect(scaled?.differencePercent).toBe(-50);
  });

  it('keeps a whole month as it is', () => {
    const whole = { ...report, isWholeMonth: true };

    expect(wholeMonthReport(whole)).toBe(whole);
  });
});
