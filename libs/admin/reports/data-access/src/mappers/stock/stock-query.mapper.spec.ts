import { describe, expect, it } from 'vitest';

import {
  toDiscrepanciesQuery,
  toPurchasesQuery,
  toSlowQuery,
  toStockAbcQuery,
  toStockPageQuery,
} from './stock-query.mapper';

const list = { month: '2026-11-01', group: '', search: '  ', page: 1, pageSize: 50 };

describe('stock query mappers', () => {
  it('leaves out «Усі групи» and an empty search, and sends months as a number', () => {
    expect(toSlowQuery({ ...list, mode: 'noSales', minMonths: '12' })).toEqual({
      month: '2026-11-01',
      group: undefined,
      search: undefined,
      page: 1,
      pageSize: 50,
      mode: 'noSales',
      minMonths: 12,
    });
  });

  it('adds the kind, the direction and the matrix cell', () => {
    expect(toPurchasesQuery({ ...list, group: 'KEDR', kind: 'under' })).toMatchObject({
      group: 'KEDR',
      kind: 'under',
    });
    expect(toDiscrepanciesQuery({ ...list, direction: 'less' }).direction).toBe('moreSold');
    expect(toDiscrepanciesQuery({ ...list, direction: 'more' }).direction).toBe('moreOut');
    expect(toStockAbcQuery({ ...list, class: 'C', stability: 'rare' })).toMatchObject({
      class: 'C',
      stability: 'rare',
    });
    expect(toStockPageQuery({ search: ' GWK ', page: 2, pageSize: 25 })).toEqual({
      search: 'GWK',
      page: 2,
      pageSize: 25,
    });
  });
});
