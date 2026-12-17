import { describe, expect, it } from 'vitest';

import { seasonChartData } from './season-chart';

const sales = [
  ...Array.from({ length: 12 }, (_, index) => ({
    month: `2025-${String(index + 1).padStart(2, '0')}-01`,
    dollars: 100 + index,
    isPartial: false,
  })),
  { month: '2026-01-01', dollars: 90, isPartial: false },
  { month: '2026-02-01', dollars: 40, isPartial: true },
];
const season = [0.97, 0.83, 0.99, 0.9, 1, 1, 1.1, 1, 1.19, 1.2, 1, 0.8];

describe('seasonChartData', () => {
  it('puts both years by calendar month, the season in %, the buy month and the peak', () => {
    const data = seasonChartData(sales, season, '2027-01-01');
    expect(data.labels[0]).toBe('січ');
    expect(data.lastYear[0]).toBe(100);
    expect(data.thisYear.slice(0, 3)).toEqual([90, null, null]);
    expect(data.running).toEqual([null, 40, ...Array.from({ length: 10 }, () => null)]);
    expect(data.season[9]).toBe(120);
    expect(data.buyIndex).toBe(0);
    expect(data.peakIndex).toBe(9);
    expect(data.years).toEqual([2025, 2026]);
    expect(data.peakText).toBe('пік на 20 % більше');
  });

  it('words a strong peak as a ratio, not «+250 %» (owner 2026-12-17)', () => {
    const strong = season.map((value, index) => (index === 9 ? 3.5 : value));
    expect(seasonChartData(sales, strong, '2027-01-01').peakText).toBe('пік у 3,5 раза більше');
  });
});
