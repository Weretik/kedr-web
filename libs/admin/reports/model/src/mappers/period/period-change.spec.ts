import { describe, expect, it } from 'vitest';

import {
  changePeriodKind,
  changePeriodMonth,
  changePeriodRange,
  changePeriodYear,
  periodMonthOptions,
  periodYears,
} from './period-change';

import type { SalesMonth } from '../../entities/sales/sales-month';

const stored = (month: string, isWholeMonth = true) => ({ month, isWholeMonth }) as SalesMonth;
const months = [
  stored('2025-03-01'),
  stored('2025-11-01'),
  stored('2026-01-01'),
  stored('2026-11-01'),
  stored('2026-12-01', false),
];
const november = { kind: 'month', year: 2026, from: '2026-11-01', to: '2026-11-01' } as const;

describe('period changes', () => {
  it('lists the stored years, newest first', () => {
    expect(periodYears(months)).toEqual([2026, 2025]);
  });

  it('switches a month to its year and back to the last month of the range', () => {
    const year = changePeriodKind(november, 'year', months);
    expect(year).toEqual({ kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' });
    expect(changePeriodKind(year, 'month', months)).toEqual(november);
  });

  it('keeps the month of the year when it is stored, else takes the newest whole one', () => {
    expect(changePeriodYear(november, 2025, months).from).toBe('2025-11-01');
    const january = { ...november, from: '2026-01-01', to: '2026-01-01' };
    expect(changePeriodYear(january, 2025, months).from).toBe('2025-11-01');
  });

  it('chooses a month and keeps the range in order', () => {
    expect(changePeriodMonth(november, '2026-01-01')).toEqual({
      ...november,
      from: '2026-01-01',
      to: '2026-01-01',
    });
    const year = { kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' } as const;
    expect(changePeriodRange(year, '2026-12-01', year.to)).toEqual({
      ...year,
      from: '2026-12-01',
      to: '2026-12-01',
    });
    const march = { ...year, from: '2026-03-01' };
    expect(changePeriodRange(march, march.from, '2026-01-01').from).toBe('2026-01-01');
  });

  it('offers every month from January for «від» and the stored ones for «до»', () => {
    const options = periodMonthOptions(months, 2026);
    expect(options.from.map((item) => item.month)).toHaveLength(12);
    expect(options.to.map((item) => item.month)).toEqual([
      '2026-01-01',
      '2026-11-01',
      '2026-12-01',
    ]);
    expect(options.to[2]?.isWholeMonth).toBe(false);
  });
});
