import { describe, expect, it } from 'vitest';

import {
  mapSalesDeviations,
  mapSalesUpload,
  toNameLinksQuery,
  toSalesByMonthQuery,
} from './reports.mapper';

describe('reports mapper', () => {
  it('leaves empty filters out of the sales query', () => {
    expect(toSalesByMonthQuery({ product: '  ', buyerKey: '', page: 2, pageSize: 50 })).toEqual({
      product: undefined,
      buyer: undefined,
      page: 2,
      pageSize: 50,
    });
    expect(
      toSalesByMonthQuery({ product: ' ручка ', buyerKey: 'оріон тов', page: 1, pageSize: 50 }),
    ).toMatchObject({ product: 'ручка', buyer: 'оріон тов' });
  });

  it('trims the name search of the link list', () => {
    expect(
      toNameLinksQuery({
        kind: 'buyer',
        onlyUnlinked: true,
        search: ' ор ',
        page: 1,
        pageSize: 50,
      }),
    ).toEqual({ kind: 'buyer', onlyUnlinked: true, search: 'ор', page: 1, pageSize: 50 });
  });

  it('reads an upload answer', () => {
    const answer = {
      months: [
        {
          month: '2026-12-01',
          periodFrom: '2026-12-01',
          periodTo: '2026-12-16',
          replaced: true,
          lines: 120,
        },
      ],
      lines: 120,
      buyers: 14,
      products: 80,
      unlinkedProducts: 3,
      unlinkedBuyers: 2,
      skippedRows: 0,
      skippedExamples: [],
    };

    expect(mapSalesUpload(answer)).toEqual(answer);
  });

  it('refuses a deviation answer with an unknown measure', () => {
    expect(() =>
      mapSalesDeviations({
        month: '2026-12-01',
        periodFrom: '2026-12-01',
        periodTo: '2026-12-31',
        isWholeMonth: true,
        comparedMonths: [],
        threshold: 30,
        measure: 'weight',
        sagging: [],
        overNorm: [],
        rare: [],
        rareTotal: 0,
      }),
    ).toThrow();
  });
});
