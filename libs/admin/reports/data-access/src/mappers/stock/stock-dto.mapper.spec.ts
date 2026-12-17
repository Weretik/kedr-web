import { describe, expect, it } from 'vitest';

import { mapStockForecast, mapStockSummary, shiftMonth } from './stock-analysis.mapper';
import { mapStockCodeLinks, mapStockDiscrepancies } from './stock-checks.mapper';
import { mapStockGroups, mapStockProduct } from './stock-data.mapper';
import { mapStockAbc } from './stock-lists.mapper';

const card = { count: 2, pieces: 5, dollars: 70 };
const page = { page: 1, pageSize: 50, total: 1 };

describe('stock answer mappers', () => {
  it('turns the summary percents into fractions and names the first window month', () => {
    const summary = mapStockSummary({
      month: '2026-11-01',
      windowMonths: ['2025-12-01', '2026-11-01'],
      tiles: {
        stock: { dollars: 300, pieces: 40, changeFromPrevious: 8, changeFromFirst: null },
        slow: { count: 3, dollars: 50, change: -10, isWindowHighest: true },
        underbought: card,
        overbought: card,
      },
      series: [],
      groups: [{ group: 'KEDR', products: 4, stockDollars: 90, monthsOfCover: null }],
      storeMonthsOfCover: 2.5,
      actions: [],
      top: { slow: [], overbought: [], underbought: [], discrepancies: [] },
    });

    expect(summary).toMatchObject({
      from: '2025-12-01',
      stock: { quantity: 40, change: 0.08, changeFromFirst: null },
      slow: { change: -0.1, highestOfWindow: true },
      lost: { count: 2, quantity: 5, dollars: 70 },
      groups: [{ group: 'KEDR', stockDollars: 90, coverMonths: null }],
    });
  });

  it('reads the forecast season and the averages window', () => {
    const forecast = mapStockForecast({
      targetMonth: '2026-12-01',
      baseMonth: '2026-11-01',
      stockDate: '2026-12-17',
      cover: 1,
      cards: { ...card, targetChange: -3, toOrderLeftOut: 1, slowLeftOut: 4 },
      seasonality: {
        index: [0.8, 0.9, 1, 1, 1, 1, 1, 1, 1, 1, 1.1, 0.97],
        years: [{ year: 2026, dollars: [10, null, ...Array(10).fill(null)] }],
      },
      ...page,
      rows: [],
    });

    expect(forecast).toMatchObject({
      month: '2026-12-01',
      basedFrom: '2025-12-01',
      basedTo: '2026-11-01',
      nextIndexes: [0.8, 0.9],
      skipped: { toOrder: 1, slow: 4 },
      sales: [{ month: '2026-01-01', dollars: 10, isPartial: false }],
    });
    expect(forecast.seasonIndex).toBeCloseTo(0.97);
    expect(shiftMonth('2026-01-01', -1)).toBe('2025-12-01');
  });

  it('keeps only the months that disagree and the backend reason', () => {
    const report = mapStockDiscrepancies({
      month: '2026-11-01',
      windowMonths: ['2026-10-01', '2026-11-01'],
      cards: { moreOut: card, moreSold: card, worstMonth: null },
      byMonth: [],
      ...page,
      rows: [
        {
          code: '1',
          name: 'Ручка',
          group: null,
          differences: [null, -4],
          out: 0,
          sold: 4,
          difference: -4,
          dollars: 12,
          direction: 'moreSold',
          reason: 'soldWithoutOut',
        },
      ],
    });

    expect(report.from).toBe('2026-10-01');
    expect(report.items[0]).toMatchObject({
      outgoing: 0,
      reason: 'soldWithoutOut',
      months: [{ month: '2026-11-01', difference: -4 }],
    });
  });

  it('maps the code suggestions, the groups, the matrix and the product advice', () => {
    const links = mapStockCodeLinks({
      summary: { withoutPair: 5, strongSuggestions: 2, resolved: 9 },
      ...page,
      rows: [
        {
          name: 'Завіса',
          key: 'завіса',
          months: 3,
          lastMonth: '2026-11-01',
          quantity: 4,
          dollars: 20,
          suggestions: [
            {
              code: '26657',
              name: 'Завіса 100',
              group: null,
              score: 92,
              verdict: 'same',
              words: [],
            },
          ],
        },
      ],
    });
    expect(links).toMatchObject({ unmatched: 5, similar: 2, linked: 9 });
    expect(links.items[0]?.suggestions[0]?.similarity).toBeCloseTo(0.92);

    expect(mapStockGroups([{ group: 'KEDR', products: 3 }])).toEqual(['KEDR']);

    const abc = mapStockAbc({
      month: '2026-11-01',
      seriesMonths: Array.from({ length: 24 }, (_, index) => shiftMonth('2024-12-01', index)),
      totalDollars: 1,
      matrix: [{ class: 'A', stability: 'jumps', count: 1, dollars: 1, share: 40 }],
      ...page,
      rows: [],
    });
    expect(abc).toMatchObject({ from: '2025-12-01', to: '2026-11-01' });

    const product = mapStockProduct({
      code: '8311',
      name: 'Циліндр',
      group: null,
      month: '2026-11-01',
      stock: 167,
      stockNow: 160,
      stockDate: '2026-12-17',
      averagePerMonth: 13,
      medianPerMonth: 12,
      monthsOfCover: 12.8,
      price: 4.8,
      dollars: 806,
      lastSaleMonth: '2026-11-01',
      monthsWithoutSales: 0,
      lastIncomingMonth: '2026-10-01',
      lastIncomingQuantity: 170,
      status: 'overYear',
      recommendation: { kind: 'doNotBuy', until: '2027-11-01', quantity: 39 },
      months: [{ month: '2026-11-01', sold: 2, in: null, out: 3, end: 167 }],
      buyers: [],
    });
    expect(product).toMatchObject({
      status: 'overYear',
      lastBatch: { month: '2026-10-01', quantity: 170 },
      buyAfter: '2027-11-01',
      nextBatchMax: 39,
      keepMinimum: null,
      months: [{ month: '2026-11-01', sold: 2, incoming: 0, outgoing: 3, endStock: 167 }],
    });
  });
});
