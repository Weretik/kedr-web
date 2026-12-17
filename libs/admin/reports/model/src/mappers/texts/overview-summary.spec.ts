import { describe, expect, it } from 'vitest';

import { figureDelta, overviewSummary } from './overview-summary';

import type { SalesOverview } from '../../entities/sales/sales-overview';

const spaces = (text: string) => text.replace(/[\u00a0\u202f]/g, ' ');

const drivers = { base: 0, current: 0, growth: [], decline: [] };

const overview: SalesOverview = {
  month: '2026-11-01',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-10-01'],
  lastYearMonth: '2025-11-01',
  base: 'usual',
  turnover: { current: 41200, usual: 38900, lastYear: 36100, mean: 38900 },
  buyers: { current: 86, usual: 90, lastYear: 84, mean: 90 },
  products: { current: 612, usual: 594, lastYear: 572, mean: 594 },
  averageCheck: { current: 479, usual: 432, lastYear: 430, mean: 432 },
  usualMonthTurnover: 38900,
  meanMonthTurnover: 38900,
  months: [],
  productDrivers: {
    ...drivers,
    growth: [
      { key: 'g', name: 'CLASS 410B', code: null, base: 900, current: 2100, difference: 1200 },
    ],
    decline: [
      { key: 'd', name: 'HRoz-06.081', code: null, base: 2450, current: 540, difference: -1910 },
    ],
  },
  buyerDrivers: drivers,
  lostBuyers: [
    { key: 'a', name: 'Арка Дім', code: null, usual: 1240, monthsBought: [] },
    { key: 'm', name: 'ФОП Мельник', code: null, usual: 880, monthsBought: [] },
  ],
  lostBuyersTotal: 2,
  newBuyers: [],
  newBuyersTotal: 0,
};

describe('overviewSummary', () => {
  it('writes the month in five plain sentences', () => {
    expect(
      overviewSummary(overview).map((line) => [spaces(line.tag), spaces(line.text), line.tone]),
    ).toEqual(
      [
        ['+6 %', 'Оборот 41 200 $ — вище звичайного на 2 300 $.', 'good'],
        ['−1 910 $', 'Найбільше просів товар HRoz-06.081.', 'bad'],
        ['+1 200 $', 'Найбільше зріс товар CLASS 410B.', 'good'],
        ['2', 'постійних покупців нічого не взяли — зазвичай це 2 120 $ на місяць.', 'bad'],
        ['+14 %', 'до листопад 2025: тоді 36 100 $.', 'good'],
      ].map(([tag, text, tone]) => [spaces(tag), text, tone]),
    );
  });

  it('leaves out what it cannot say', () => {
    const lines = overviewSummary({
      ...overview,
      turnover: { current: 10, usual: 0, lastYear: null, mean: 0 },
      lastYearMonth: null,
      productDrivers: drivers,
      lostBuyers: [],
      lostBuyersTotal: 0,
    });
    expect(lines).toEqual([]);
  });

  it('writes a figure against usual or last year', () => {
    expect(
      figureDelta({ current: 110, usual: 100, lastYear: 120, mean: 100 }, 'usual', 'money'),
    ).toEqual({
      text: '+10 %',
      good: true,
    });
    expect(
      figureDelta({ current: 86, usual: 90, lastYear: 84, mean: 90 }, 'usual', 'count')?.text,
    ).toBe('−4');
    expect(
      figureDelta({ current: 86, usual: 90, lastYear: 84, mean: 90 }, 'lastYear', 'count')?.text,
    ).toBe('+2');
    expect(
      figureDelta({ current: 1, usual: 0, lastYear: null, mean: 0 }, 'lastYear', 'money'),
    ).toBeNull();
  });
});
