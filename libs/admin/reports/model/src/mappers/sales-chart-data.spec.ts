import { describe, expect, it } from 'vitest';

import { formatAxisNumber, quantityByMonth, turnoverByCurrency } from './sales-chart-data';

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

  it('leaves out a currency with no turnover in any month (owner 2026-12-16: no empty chart)', () => {
    const series = turnoverByCurrency(months, [
      {
        month: '2026-12-01',
        quantity: 5,
        turnover: [
          { currency: 'USD', amount: 7 },
          { currency: 'UAH', amount: 0 },
        ],
      },
    ]);

    expect(series).toEqual([{ currency: 'USD', values: [0, 0, 7] }]);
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

describe('formatAxisNumber', () => {
  it('keeps axis labels short: whole numbers, thousands as «тис.»', () => {
    expect(formatAxisNumber(0)).toBe('0');
    expect(formatAxisNumber(800)).toBe('800');
    expect(formatAxisNumber(12_500).replace(/\s/g, ' ')).toBe('12,5 тис.');
  });
});
