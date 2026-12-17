import { describe, expect, it } from 'vitest';

import { mapBuyerSuggestions } from './buyer-suggestions.mapper';
import { mapSalesAbc, toSalesAbcQuery } from './sales-abc.mapper';
import { mapSeasonality, toSeasonalityQuery } from './seasonality.mapper';

describe('insight page mappers', () => {
  it('leaves an empty search out of the abc query', () => {
    expect(
      toSalesAbcQuery({
        from: '2026-01-01',
        to: '2026-11-01',
        subject: 'buyers',
        class: 'A',
        search: '  ',
        page: 1,
        pageSize: 50,
      }),
    ).toEqual({
      from: '2026-01-01',
      to: '2026-11-01',
      subject: 'buyers',
      class: 'A',
      search: undefined,
      page: 1,
      pageSize: 50,
    });
  });

  it('trims the seasonality search', () => {
    expect(
      toSeasonalityQuery({ onlySeasonal: false, search: ' ручка ', page: 2, pageSize: 25 }),
    ).toEqual({ onlySeasonal: false, search: 'ручка', page: 2, pageSize: 25 });
  });

  it('refuses an abc row of an unknown class', () => {
    expect(() =>
      mapSalesAbc({
        from: '2026-01-01',
        to: '2026-11-01',
        subject: 'products',
        hasLastYear: false,
        turnover: 1,
        lastYearTurnover: null,
        classes: [],
        pareto: [],
        concentration: null,
        items: [
          {
            rank: 1,
            key: 'k',
            name: 'n',
            code: null,
            class: 'D',
            turnover: 1,
            share: 100,
            cumulativeShare: 100,
            lastYearClass: null,
          },
        ],
        page: 1,
        pageSize: 50,
        total: 1,
      }),
    ).toThrow();
  });

  it('refuses a product with a month out of 1–12', () => {
    const product = {
      key: 'k',
      name: 'n',
      code: null,
      index: Array(12).fill(1),
      peakFrom: 13,
      peakTo: 1,
      peakIndex: 1.4,
      buyBefore: 12,
    };
    expect(() =>
      mapSeasonality({
        enoughData: true,
        wholeMonths: 23,
        firstMonth: '2025-01-01',
        lastMonth: '2026-11-01',
        overall: Array(12).fill(1),
        soon: [],
        soonTotal: 0,
        items: [product],
        page: 1,
        pageSize: 50,
        total: 1,
      }),
    ).toThrow();
  });

  it('refuses suggestions without the buyer figures', () => {
    expect(() => mapBuyerSuggestions({ key: 'k', name: 'n' })).toThrow();
  });
});
