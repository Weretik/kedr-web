import { describe, expect, it } from 'vitest';

import { analysisMonths, chosenAnalysisMonth } from './analysis-months';

import type { SalesMonth } from '../../entities/sales/sales-month';

const months = [
  { month: '2026-10-01', isWholeMonth: true },
  { month: '2026-11-01', isWholeMonth: true },
  { month: '2026-12-01', isWholeMonth: false },
] as SalesMonth[];

describe('analysis months', () => {
  it('leaves out the running month and picks the newest whole one by default', () => {
    const whole = analysisMonths(months);

    expect(whole.map((month) => month.month)).toEqual(['2026-10-01', '2026-11-01']);
    expect(chosenAnalysisMonth('', whole)).toBe('2026-11-01');
    expect(chosenAnalysisMonth('2026-12-01', whole)).toBe('2026-11-01');
    expect(chosenAnalysisMonth('2026-10-01', whole)).toBe('2026-10-01');
  });
});
