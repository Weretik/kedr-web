import { describe, expect, it } from 'vitest';

import { itemChartData } from './item-chart-data';

import type { DeviationItem } from '../../entities/sales-deviations';

describe('itemChartData', () => {
  it('uses whole-month values and marks the chosen month', () => {
    const data = itemChartData({
      month: '2026-12-01',
      usualWholeMonth: 12,
      months: [
        { month: '2026-11-01', amount: 10, wholeMonthAmount: 10, isWholeMonth: true },
        { month: '2026-12-01', amount: 5, wholeMonthAmount: 9.7, isWholeMonth: false },
      ],
    } as DeviationItem);

    expect(data.values).toEqual([10, 9.7]);
    expect(data.selected).toBe(data.labels[1]);
    expect(data.usual).toBe(12);
  });
});
