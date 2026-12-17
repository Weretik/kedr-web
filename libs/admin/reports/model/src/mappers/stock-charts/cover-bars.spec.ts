import { describe, expect, it } from 'vitest';

import { coverBar, coverTone, discrepancyCells, longestGroup, pageOf } from './cover-bars';

describe('cover bars', () => {
  it('colors the months of stock: red past 6, amber past 2', () => {
    expect(coverTone(20)).toBe('bad');
    expect(coverTone(4.2)).toBe('warn');
    expect(coverTone(1.4)).toBe('good');
    expect(coverTone(null)).toBe('neutral');
  });

  it('fills a bar up to its scale', () => {
    expect(coverBar(10.5, 21)).toEqual({ width: 50, tone: 'bad' });
    expect(coverBar(40, 21).width).toBe(100);
    expect(coverBar(null, 21).width).toBe(0);
  });
});

describe('discrepancyCells', () => {
  it('gives each month its difference and mark', () => {
    const months = ['2026-01-01', '2026-02-01', '2026-03-01', '2026-04-01'];
    const row = {
      months: [
        { month: '2026-01-01', outgoing: 500, sold: 0 },
        { month: '2026-02-01', outgoing: 2, sold: 1 },
        { month: '2026-04-01', outgoing: 0, sold: 35 },
      ],
    };
    expect(discrepancyCells(row, months)).toEqual([
      { month: '2026-01-01', label: '+500', tone: 'big' },
      { month: '2026-02-01', label: '+1', tone: 'more' },
      { month: '2026-03-01', label: '·', tone: 'none' },
      { month: '2026-04-01', label: '−35', tone: 'less' },
    ]);
  });
});

describe('pageOf', () => {
  it('cuts the rows of a page counted from 1', () => {
    expect(pageOf([1, 2, 3, 4, 5], 2, 2)).toEqual([3, 4]);
  });
});

describe('longestGroup', () => {
  it('takes the group with the most months of stock', () => {
    const groups = [
      { group: 'A', coverMonths: 2 },
      { group: 'B', coverMonths: null },
      { group: 'C', coverMonths: 20.3 },
    ];
    expect(longestGroup(groups)?.group).toBe('C');
    expect(longestGroup([{ group: 'B', coverMonths: null }])).toBeNull();
  });
});
