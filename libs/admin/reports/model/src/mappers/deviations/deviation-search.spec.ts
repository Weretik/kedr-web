import { describe, expect, it } from 'vitest';

import { searchDeviationRows } from './deviation-search';

import type { DeviationRow } from '../../entities/sales/sales-deviations';

const row = (key: string, name: string, code: string | null): DeviationRow => ({
  key,
  name,
  code,
  currency: 'USD',
  usual: 1,
  current: 0,
  difference: -1,
  differencePercent: -100,
  monthsSold: 2,
  stockOut: false,
  mean: 90,
});

const rows = [row('a', 'KEDR ручка Black mat', '8867'), row('b', 'Замок CLASS 410', null)];

describe('searchDeviationRows', () => {
  it('finds by every word of the name or by the code, case ignored', () => {
    expect(searchDeviationRows(rows, 'kedr BLACK').map((item) => item.key)).toEqual(['a']);
    expect(searchDeviationRows(rows, '8867').map((item) => item.key)).toEqual(['a']);
    expect(searchDeviationRows(rows, '  ')).toHaveLength(2);
    expect(searchDeviationRows(rows, 'немає')).toHaveLength(0);
  });
});
