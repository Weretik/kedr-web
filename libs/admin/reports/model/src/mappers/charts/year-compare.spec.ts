import { describe, expect, it } from 'vitest';

import { monthOf, monthsOfYear, storedYears, yearCompare } from './year-compare';

const sale = (month: string, quantity: number, usd: number) => ({
  month,
  quantity,
  turnover: [
    { currency: 'USD', amount: usd },
    { currency: 'UAH', amount: 999 },
  ],
});

const months = ['2025-01-01', '2025-02-01', '2026-01-01', '2026-02-01', '2026-03-01'];
const totals = [sale('2025-01-01', 5, 50), sale('2026-01-01', 7, 70), sale('2026-03-01', 1, 10)];

describe('year compare', () => {
  it('lists years newest first and the months of one year', () => {
    expect(storedYears(months)).toEqual([2026, 2025]);
    expect(monthsOfYear(months, 2025)).toEqual(['2025-01-01', '2025-02-01']);
  });

  it('puts each month next to the same month last year, dollars only', () => {
    const data = yearCompare(months, totals, 2026, 'turnover');

    expect(data.current).toEqual([70, 0, 10]);
    expect(data.lastYear).toEqual([50, 0, null]);
    expect(data.hasLastYear).toBe(true);
    expect(yearCompare(months, totals, 2026, 'quantity').current).toEqual([7, 0, 1]);
  });

  it('has no last year when it is not stored', () => {
    expect(yearCompare(months, totals, 2025, 'turnover').hasLastYear).toBe(false);
  });

  it('marks the running month only inside the shown year', () => {
    expect(monthOf(new Date(2026, 11, 16))).toBe('2026-12-01');
    expect(yearCompare(months, totals, 2026, 'turnover', '2026-03-01').running).toBe(2);
    expect(yearCompare(months, totals, 2025, 'turnover', '2026-03-01').running).toBe(-1);
  });
});
