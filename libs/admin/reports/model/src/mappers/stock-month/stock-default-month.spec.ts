import { describe, expect, it } from 'vitest';

import {
  changeStockYear,
  defaultStockMonth,
  readStockMonth,
  stockMonthOptions,
} from './stock-default-month';

const month = (value: string, isPartial = false) => ({ month: value, isPartial });
const year2026 = [
  ...Array.from({ length: 11 }, (_, index) =>
    month(`2026-${String(index + 1).padStart(2, '0')}-01`),
  ),
  month('2026-12-01', true),
];

describe('stockMonthOptions', () => {
  it('lists the months oldest first and marks the running one, which can be opened', () => {
    const options = stockMonthOptions([month('2026-12-01', true), month('2026-11-01')]);
    expect(options).toEqual([
      { month: '2026-11-01', isWholeMonth: true },
      { month: '2026-12-01', isWholeMonth: false },
    ]);
  });
});

describe('defaultStockMonth', () => {
  it('takes the newest whole month of the current year, never the running one (SC-17)', () => {
    expect(defaultStockMonth(stockMonthOptions(year2026), '2026-12-17')).toBe('2026-11-01');
  });

  it('falls back to the newest whole month stored when the year has none', () => {
    const options = stockMonthOptions([month('2026-11-01'), month('2027-01-01', true)]);
    expect(defaultStockMonth(options, '2027-01-10')).toBe('2026-11-01');
  });

  it('takes a running month only when nothing else is stored', () => {
    expect(defaultStockMonth(stockMonthOptions([month('2026-01-01', true)]), '2026-01-10')).toBe(
      '2026-01-01',
    );
    expect(defaultStockMonth([], '2026-01-10')).toBe('');
  });
});

describe('readStockMonth', () => {
  it('keeps a stored month from the address and drops an unknown one', () => {
    const options = stockMonthOptions(year2026);
    expect(readStockMonth('2026-05-01', options, '2026-12-17')).toBe('2026-05-01');
    expect(readStockMonth('2020-05-01', options, '2026-12-17')).toBe('2026-11-01');
    expect(readStockMonth(null, options, '2026-12-17')).toBe('2026-11-01');
  });
});

describe('changeStockYear', () => {
  it('keeps the calendar month when the other year has it, else its newest whole month', () => {
    const options = stockMonthOptions([month('2025-05-01'), month('2025-12-01'), ...year2026]);
    expect(changeStockYear(options, '2026-05-01', 2025)).toBe('2025-05-01');
    expect(changeStockYear(options, '2026-07-01', 2025)).toBe('2025-12-01');
    expect(changeStockYear(options, '2025-12-01', 2026)).toBe('2026-11-01');
  });
});
