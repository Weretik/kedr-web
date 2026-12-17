import { describe, expect, it } from 'vitest';

import { differenceBars, pairedMonthBars, rowChartMonth } from './year-bars';

const row = (key: string, difference: number) => ({ key, name: key, difference });

describe('year over year bars', () => {
  it('scales the biggest change to the full width', () => {
    expect(differenceBars([row('a', 8000), row('b', 2000)])).toEqual([
      { key: 'a', name: 'a', difference: 8000, width: 100 },
      { key: 'b', name: 'b', difference: 2000, width: 25 },
    ]);
    expect(differenceBars([row('c', -400), row('d', -100)])[1]?.width).toBe(25);
  });

  it('gives each month a pair of heights against the biggest month of the row', () => {
    expect(
      pairedMonthBars([
        { month: '2026-01-01', base: 50, current: 100 },
        { month: '2026-02-01', base: 25, current: 0 },
      ]),
    ).toEqual([
      { month: '2026-01-01', base: 50, current: 100 },
      { month: '2026-02-01', base: 25, current: 0 },
    ]);
    expect(pairedMonthBars([{ month: '2026-01-01', base: 0, current: 0 }])[0]?.base).toBe(0);
  });

  it('opens «Графік» on the newest month the row sold in', () => {
    const months = [
      { month: '2026-10-01', base: 5, current: 7 },
      { month: '2026-11-01', base: 3, current: 0 },
    ];
    expect(rowChartMonth(months, '2026-11-01')).toBe('2026-10-01');
    expect(rowChartMonth([], '2026-11-01')).toBe('2026-11-01');
  });
});
