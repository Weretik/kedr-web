import { describe, expect, it } from 'vitest';

import { dollarSeries, lastChange, summaryTrendNote } from './summary-trend';

const series = [
  { month: '2026-01-01', stockDollars: 200, salesDollars: 100 },
  { month: '2026-09-01', stockDollars: 200, salesDollars: 150 },
  { month: '2026-10-01', stockDollars: 260, salesDollars: 140 },
  { month: '2026-11-01', stockDollars: 302, salesDollars: 132 },
];

describe('dollarSeries', () => {
  it('keeps the stock and the turnover in whole dollars', () => {
    const result = dollarSeries(series);
    expect(result.labels).toEqual(['січ', 'вер', 'жов', 'лис']);
    expect(result.stock).toEqual(series.map((item) => Math.round(item.stockDollars)));
    expect(result.sales).toEqual(series.map((item) => Math.round(item.salesDollars)));
  });
});

describe('summaryTrendNote', () => {
  it('compares the last two months with the month before them', () => {
    expect(summaryTrendNote(series)).toEqual({
      text: 'З вересня склад +51 %, продажі −12 %.',
      tone: 'bad',
    });
  });

  it('words a stock that grew many times (owner 2026-12-17)', () => {
    const grown = [
      ...series.slice(0, 3),
      { month: '2026-11-01', stockDollars: 900, salesDollars: 132 },
    ];
    expect(summaryTrendNote(grown)?.text).toBe('З вересня склад у 4,5 раза більше, продажі −12 %.');
  });

  it('is calm when sales grow faster and quiet with too few months', () => {
    const calm = series.map((item) => ({ ...item, salesDollars: item.stockDollars * 2 }));
    expect(summaryTrendNote(calm)?.tone).toBe('info');
    expect(summaryTrendNote(series.slice(0, 2))).toBeNull();
  });
});

describe('lastChange', () => {
  it('compares the last month with the one before and sees the year high', () => {
    const result = lastChange([100, 110, 134.2]);
    expect(result.change).toBeCloseTo(0.22);
    expect(result.highest).toBe(true);
    expect(lastChange([100, 50]).highest).toBe(false);
    expect(lastChange([])).toEqual({ change: null, highest: false });
  });
});
