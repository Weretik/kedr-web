import { describe, expect, it } from 'vitest';

import { formatAxisNumber, salesValue, valuesByMonth } from './sales-chart-data';

describe('formatAxisNumber', () => {
  it('keeps axis labels short: whole numbers, thousands as «тис.»', () => {
    expect(formatAxisNumber(0)).toBe('0');
    expect(formatAxisNumber(800)).toBe('800');
    expect(formatAxisNumber(12_500).replace(/\s/g, ' ')).toBe('12,5 тис.');
  });
});

describe('values in the chosen measure', () => {
  it('takes pieces or only the dollar turnover', () => {
    const turnover = [
      { currency: 'UAH', amount: 500 },
      { currency: 'USD', amount: 12 },
    ];

    expect(salesValue(3, turnover, 'quantity')).toBe(3);
    expect(salesValue(3, turnover, 'turnover')).toBe(12);
    expect(
      valuesByMonth(
        ['2026-01-01', '2026-02-01'],
        [{ month: '2026-02-01', quantity: 2, turnover }],
        'turnover',
      ),
    ).toEqual([0, 12]);
  });
});
