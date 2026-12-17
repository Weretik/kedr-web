import { describe, expect, it } from 'vitest';

import {
  monthIn,
  monthOfAfter,
  shortMonth,
  shortMonthYear,
  stockEndTitle,
  stockForMonth,
  stockPlate,
} from './stock-month-text';

describe('stock month texts', () => {
  it('names the end of the month and says the running month is partial (SC-17)', () => {
    const options = [
      { month: '2026-11-01', isWholeMonth: true },
      { month: '2026-12-01', isWholeMonth: false },
    ];
    expect(stockPlate('2026-11-01', options)).toEqual({
      title: 'На кінець листопада 2026',
      compare: 'грудень ще не повний',
    });
    expect(stockPlate('2026-12-01', options).compare).toBe('місяць ще не повний');
    expect(stockPlate('2026-10-01', options.slice(0, 1)).compare).toBe('');
  });

  it('builds block titles and the month after', () => {
    expect(stockEndTitle('2026-11-01')).toBe('на кінець листопада 2026');
    expect(stockForMonth('2026-01-01')).toBe('до січня');
    expect(monthOfAfter('2026-12-01')).toBe('2027-01-01');
    expect(monthOfAfter('2026-03-01')).toBe('2026-04-01');
    expect(monthIn('2026-11-01')).toBe('листопаді');
    expect(shortMonthYear('2026-04-01')).toBe('кві 2026');
    expect(shortMonth('2026-04-01')).toBe('кві');
  });
});
