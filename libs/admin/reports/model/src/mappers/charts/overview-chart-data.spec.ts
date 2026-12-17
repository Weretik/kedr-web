import { describe, expect, it } from 'vitest';

import { overviewChartData } from './overview-chart-data';

import type { SalesOverview } from '../../entities/sales/sales-overview';

const overview = { usualMonthTurnover: 38900 } as SalesOverview;

describe('overviewChartData', () => {
  it('draws this year, last year, a dotted running month and the usual line', () => {
    const data = overviewChartData({
      ...overview,
      month: '2026-12-01',
      months: [
        { month: '2025-12-01', turnover: 30, wholeMonthTurnover: 30, isWholeMonth: true },
        { month: '2026-11-01', turnover: 40, wholeMonthTurnover: 40, isWholeMonth: true },
        { month: '2026-12-01', turnover: 20, wholeMonthTurnover: 39, isWholeMonth: false },
      ],
    });

    expect(data.year).toBe(2026);
    expect(data.current.slice(10)).toEqual([40, null]);
    expect(data.projection.slice(10)).toEqual([40, 39]);
    expect(data.lastYear[11]).toBe(30);
    expect(data.hasLastYear).toBe(true);
    expect(data.usual).toBe(38900);
    expect(data.selected).toBe(11);
  });
});
