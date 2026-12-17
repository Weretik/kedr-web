import { describe, expect, it } from 'vitest';

import { itemChartData } from './item-chart-data';

import type { DeviationItem } from '../../entities/sales/sales-deviations';

describe('itemChartData', () => {
  it('uses whole-month values and marks the chosen month', () => {
    const data = itemChartData({
      month: '2026-12-01',
      usualWholeMonth: 12,
      mean: 12,
      meanWholeMonth: 12,
      months: [
        { month: '2026-11-01', amount: 10, wholeMonthAmount: 10, isWholeMonth: true },
        { month: '2026-12-01', amount: 5, wholeMonthAmount: 9.7, isWholeMonth: false },
      ],
    } as DeviationItem);

    expect(data.values).toEqual([10, 9.7]);
    expect(data.selected).toBe(data.labels[1]);
    expect(data.usual).toBe(12);
    expect(data.labels).toEqual(['лис', 'гру']);
  });

  it('names the lowest and the highest month, with the year when months span two years', () => {
    const data = itemChartData({
      month: '2026-01-01',
      usualWholeMonth: 12,
      mean: 12,
      meanWholeMonth: 12,
      months: [
        { month: '2025-12-01', amount: 7, wholeMonthAmount: 7, isWholeMonth: true },
        { month: '2026-01-01', amount: 3, wholeMonthAmount: 3, isWholeMonth: true },
        { month: '2026-02-01', amount: 20, wholeMonthAmount: 20, isWholeMonth: true },
      ],
    } as DeviationItem);

    expect(data.manyYears).toBe(true);
    expect(data.lowest).toBe('січ 26');
    expect(data.highest).toBe('лют 26');
  });

  it('keeps the running month out of the lowest and the highest', () => {
    const data = itemChartData({
      month: '2026-12-01',
      usualWholeMonth: 12,
      mean: 12,
      meanWholeMonth: 12,
      months: [
        { month: '2026-10-01', amount: 10, wholeMonthAmount: 10, isWholeMonth: true },
        { month: '2026-11-01', amount: 20, wholeMonthAmount: 20, isWholeMonth: true },
        { month: '2026-12-01', amount: 1, wholeMonthAmount: 2, isWholeMonth: false },
      ],
    } as DeviationItem);

    expect(data.lowest).toBe('жов');
    expect(data.highest).toBe('лис');
    expect(data.running).toBe('гру');
  });
});
