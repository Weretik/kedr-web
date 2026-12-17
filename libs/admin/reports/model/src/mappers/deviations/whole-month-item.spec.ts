import { describe, expect, it } from 'vitest';

import { wholeMonthItem } from './whole-month-item';

import type { DeviationItem } from '../../entities/sales/sales-deviations';

const item = {
  month: '2026-12-01',
  isWholeMonth: false,
  current: 68,
  usual: 5726,
  difference: -5658,
  differencePercent: -98.8,
  usualWholeMonth: 11093,
  mean: 11093,
  meanWholeMonth: 11093,
  months: [{ month: '2026-12-01', amount: 68, wholeMonthAmount: 132, isWholeMonth: false }],
} as DeviationItem;

describe('wholeMonthItem', () => {
  it('scales a running month to a whole month next to the whole-month usual', () => {
    const view = wholeMonthItem(item);

    expect([view.current, view.usual, view.difference]).toEqual([132, 11093, -10961]);
    expect(view.differencePercent).toBe(-98.8);
  });

  it('keeps a whole month as it is', () => {
    const whole = { ...item, isWholeMonth: true };

    expect(wholeMonthItem(whole)).toBe(whole);
  });
});
