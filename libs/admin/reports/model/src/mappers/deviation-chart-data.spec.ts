import { describe, expect, it } from 'vitest';

import { deviationChartData } from './deviation-chart-data';

import type { DeviationRow } from '../entities/sales-deviations';

const row: DeviationRow = {
  productKey: 'ручка',
  productName: 'Ручка',
  productCode: '101',
  currency: 'USD',
  usual: 12,
  current: 3,
  difference: -9,
  differencePercent: -75,
  monthsSold: 3,
};

const sales = [
  {
    month: '2026-10-01',
    quantity: 10,
    turnover: [
      { currency: 'USD', amount: 20 },
      { currency: 'UAH', amount: 99 },
    ],
  },
  { month: '2026-12-01', quantity: 2, turnover: [{ currency: 'USD', amount: 3 }] },
];

describe('deviationChartData', () => {
  it('lists the compared months oldest first, then the month itself, with the usual line', () => {
    const data = deviationChartData({
      row,
      sales,
      comparedMonths: ['2026-11-01', '2026-10-01'],
      month: '2026-12-01',
      measure: 'turnover',
    });

    expect(data).toEqual({
      months: ['2026-10-01', '2026-11-01', '2026-12-01'],
      values: [20, 0, 3],
      usual: 12,
    });
  });

  it('counts pieces for the quantity measure', () => {
    expect(
      deviationChartData({
        row,
        sales,
        comparedMonths: ['2026-10-01'],
        month: '2026-12-01',
        measure: 'quantity',
      }).values,
    ).toEqual([10, 2]);
  });
});
