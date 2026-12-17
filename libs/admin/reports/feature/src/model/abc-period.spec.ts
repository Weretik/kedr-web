import { describe, expect, it } from 'vitest';

import { abcPeriod, abcPeriodLabel, storedYearsOf } from './abc-period';

const month = (value: string, isWholeMonth = true) => ({
  month: value,
  periodFrom: value,
  periodTo: value,
  isWholeMonth,
  sourceName: 'f.xlsx',
  uploadedAt: '2026-12-16T10:00:00Z',
  lines: 1,
});
const months = [
  month('2025-01-01'),
  month('2025-12-01'),
  month('2026-01-01'),
  month('2026-11-01'),
  month('2026-12-01', false),
];
const none = { period: '', year: '', month: '', from: '', to: '' };

describe('abcPeriod', () => {
  it('opens January to the newest whole month of the newest year by default', () => {
    expect(abcPeriod(none, months)).toEqual({ from: '2026-01-01', to: '2026-11-01', year: 2026 });
  });

  it('takes from and to from the address as first days of their months', () => {
    expect(abcPeriod({ ...none, from: '2025-03-15', to: '2025-06-30' }, months)).toEqual({
      from: '2025-03-01',
      to: '2025-06-01',
      year: 2025,
    });
  });

  it('takes a whole chosen year, and one month for «За місяць»', () => {
    expect(abcPeriod({ ...none, period: 'year', year: '2025' }, months)).toEqual({
      from: '2025-01-01',
      to: '2025-12-01',
      year: 2025,
    });
    expect(abcPeriod({ ...none, period: 'month', year: '2026', month: '11' }, months)).toEqual({
      from: '2026-11-01',
      to: '2026-11-01',
      year: 2026,
    });
    expect(abcPeriod({ ...none, period: 'month', month: '2025-12-01' }, months)?.from).toBe(
      '2025-12-01',
    );
  });

  it('has no period while nothing is stored', () => {
    expect(abcPeriod(none, [])).toBeNull();
  });
});

describe('abc period texts', () => {
  it('names a month or months of one year', () => {
    expect(abcPeriodLabel({ from: '2026-01-01', to: '2026-11-01', year: 2026 })).toBe(
      'Січень – листопад 2026',
    );
    expect(abcPeriodLabel({ from: '2026-11-01', to: '2026-11-01', year: 2026 })).toBe(
      'Листопад 2026',
    );
  });

  it('lists the stored years, newest first', () => {
    expect(storedYearsOf(months)).toEqual([2026, 2025]);
  });
});
