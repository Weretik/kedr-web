import { describe, expect, it } from 'vitest';

import { heatCell, overallBars, seasonFigures, wholeCalendarMonths } from './season-heat';

describe('season heat', () => {
  it('marks a strong month with its percent above the mean', () => {
    expect(heatCell(1.52)).toEqual({ level: 'strong', text: '+52 %' });
    expect(heatCell(1.25)).toEqual({ level: 'strong', text: '+25 %' });
  });

  it('keeps the other months without text: above the mean or weak', () => {
    expect(heatCell(1.1)).toEqual({ level: 'above', text: '' });
    expect(heatCell(1)).toEqual({ level: 'above', text: '' });
    expect(heatCell(0.4)).toEqual({ level: 'weak', text: '' });
  });

  it('turns the overall indexes into twelve month bars against the average', () => {
    const bars = overallBars([
      0.72, 0.78, 1.05, 1.22, 1.28, 1.08, 0.92, 0.95, 1.12, 1.15, 1.02, 0.71,
    ]);

    expect(bars).toHaveLength(12);
    expect(bars[0]).toEqual({ label: 'січ', percent: -28, level: 'below', text: '−28 %' });
    expect(bars[2]).toEqual({ label: 'бер', percent: 5, level: 'above', text: '+5 %' });
    expect(bars[4]).toEqual({ label: 'тра', percent: 28, level: 'strong', text: '+28 %' });
  });
});

describe('seasonFigures', () => {
  const overall = [0.93, 0.82, 1, 1, 1, 1, 1.12, 1, 1.22, 1, 1, 0.77];

  it('never makes the running month the strongest or the weakest', () => {
    expect(seasonFigures(overall, 12)).toEqual({
      strongest: { month: 9, percent: 22 },
      weakest: { month: 2, percent: -18 },
      current: { month: 12, percent: -23 },
    });
    expect(seasonFigures(overall, 9).strongest).toEqual({ month: 7, percent: 12 });
  });

  it('compares the running month only when a whole month of it is stored', () => {
    const whole = wholeCalendarMonths('2025-12-01', '2026-11-01');
    expect(seasonFigures(overall, 12, whole).current).toEqual({ month: 12, percent: -23 });
    const short = wholeCalendarMonths('2026-01-01', '2026-11-01');
    expect(seasonFigures(overall, 12, short).current).toEqual({ month: 12, percent: null });
  });

  it('ranks only the months with whole stored data', () => {
    const whole = wholeCalendarMonths('2026-01-01', '2026-03-01');
    expect(seasonFigures(overall, 12, whole)).toMatchObject({
      strongest: { month: 3 },
      weakest: { month: 2 },
    });
    expect(seasonFigures(overall, 12, new Set([1]))).toMatchObject({ weakest: null });
  });
});

describe('wholeCalendarMonths', () => {
  it('lists the calendar months of the stored whole months', () => {
    expect([...wholeCalendarMonths('2025-11-01', '2026-02-01')].sort((a, b) => a - b)).toEqual([
      1, 2, 11, 12,
    ]);
    expect(wholeCalendarMonths('2024-01-01', '2026-11-01').size).toBe(12);
    expect(wholeCalendarMonths(null, '2026-11-01').size).toBe(0);
  });
});
