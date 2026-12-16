import { describe, expect, it } from 'vitest';

import { quantityByMonth, turnoverByCurrency } from './sales-chart-data';

const months = ['2026-10-01', '2026-11-01', '2026-12-01'];

describe('turnoverByCurrency', () => {
  it('gives one series per currency, hryvnia first, zero for a month without sales', () => {
    const series = turnoverByCurrency(months, [
      { month: '2026-10-01', quantity: 3, turnover: [{ currency: 'USD', amount: 10 }] },
      {
        month: '2026-12-01',
        quantity: 5,
        turnover: [
          { currency: 'USD', amount: 7 },
          { currency: 'UAH', amount: 400 },
        ],
      },
    ]);

    expect(series).toEqual([
      { currency: 'UAH', values: [0, 0, 400] },
      { currency: 'USD', values: [10, 0, 7] },
    ]);
  });

  it('is empty without sales', () => {
    expect(turnoverByCurrency(months, [])).toEqual([]);
  });
});

describe('quantityByMonth', () => {
  it('puts the pieces of each month in order, zero where none sold', () => {
    expect(
      quantityByMonth(months, [
        { month: '2026-12-01', quantity: 4, turnover: [] },
        { month: '2026-10-01', quantity: 1, turnover: [] },
      ]),
    ).toEqual([1, 0, 4]);
  });
});
