import { describe, expect, it } from 'vitest';

import { chosenAnalysisMonth, monthInYear } from './analysis-months';

import type { SalesMonth } from '../../entities/sales-month';

const months = [
  { month: '2026-10-01', isWholeMonth: true },
  { month: '2026-11-01', isWholeMonth: true },
  { month: '2026-12-01', isWholeMonth: false },
] as SalesMonth[];

describe('chosenAnalysisMonth', () => {
  it('opens the newest whole month and still lets the running one be chosen', () => {
    expect(chosenAnalysisMonth('', months)).toBe('2026-11-01');
    expect(chosenAnalysisMonth('2026-12-01', months)).toBe('2026-12-01');
    expect(chosenAnalysisMonth('2025-01-01', months)).toBe('2026-11-01');
  });

  it('falls back to the running month when no month is whole yet', () => {
    expect(chosenAnalysisMonth('', [months[2] as SalesMonth])).toBe('2026-12-01');
  });
});

describe('monthInYear', () => {
  const twoYears = [
    { month: '2025-03-01', isWholeMonth: true },
    { month: '2025-11-01', isWholeMonth: true },
    ...months,
  ] as SalesMonth[];

  it('keeps the same month number when that year has it', () => {
    expect(monthInYear(twoYears, 2025, '2026-11-01')).toBe('2025-11-01');
  });

  it('opens the newest whole month of the year otherwise', () => {
    expect(monthInYear(twoYears, 2025, '2026-10-01')).toBe('2025-11-01');
    expect(monthInYear(twoYears, 2026, '2025-03-01')).toBe('2026-11-01');
  });
});
