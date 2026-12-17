import { describe, expect, it } from 'vitest';

import { indexSeries, lastChange, summaryTrendNote } from './summary-trend';

const series = [
  { month: '2026-01-01', stockDollars: 200, salesDollars: 100, slowDollars: 10 },
  { month: '2026-09-01', stockDollars: 200, salesDollars: 150, slowDollars: 10 },
  { month: '2026-10-01', stockDollars: 260, salesDollars: 140, slowDollars: 10 },
  { month: '2026-11-01', stockDollars: 302, salesDollars: 132, slowDollars: 12 },
];

describe('indexSeries', () => {
  it('counts every month against January = 100 %', () => {
    expect(indexSeries(series)).toEqual({
      labels: ['січ', 'вер', 'жов', 'лис'],
      stock: [100, 100, 130, 151],
      sales: [100, 150, 140, 132],
    });
  });

  it('leaves a series without January money at 100', () => {
    expect(indexSeries([{ ...series[0], stockDollars: 0 }]).stock).toEqual([100]);
  });
});

describe('summaryTrendNote', () => {
  it('compares the last two months with the month before them and names the days', () => {
    expect(summaryTrendNote(series, { now: 23, before: 15 })).toEqual({
      text: 'З вересня склад +51 %, продажі −12 %. Товару на складі — на 23 дні продажів (у вересні було 15).',
      tone: 'bad',
    });
  });

  it('is calm when sales grow faster and quiet with too few months', () => {
    const calm = series.map((item) => ({ ...item, salesDollars: item.stockDollars * 2 }));
    expect(summaryTrendNote(calm, { now: null, before: null })?.tone).toBe('info');
    expect(summaryTrendNote(series.slice(0, 2), { now: null, before: null })).toBeNull();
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
