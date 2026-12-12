import { expect, it } from 'vitest';

import { mergeRows, totals, reason, reviewRows } from './worksheet';

const a = { sku: '1', name: 'A', slug: 'a', inStock: true, price: 385, quantity: 20 };
const b = { ...a, sku: '2', price: 68, quantity: 40 };
it('retains order and aggregates quantities', () => {
  const rows = mergeRows([a, b], [{ ...a, quantity: 1 }]);
  expect(totals(rows)).toEqual({ units: 61, sum: 10805, blocked: false });
  expect(rows[0].quantity).toBe(21);
});
it('excludes blocked lines from goods', () => {
  expect(totals([a, { ...b, inStock: false }])).toEqual({ units: 60, sum: 7700, blocked: true });
  expect(reason({ ...a, price: null })).toBe('price');
});
it('rejects a whole duplicate group', () => {
  const result = reviewRows('1 900\n1 100\n2 40', [a], { 1: a, 2: b });
  expect(result.map((r) => r.issue)).toEqual(['overflow', 'overflow', undefined]);
});
it('rejects the 101st distinct article without partial writes', () => {
  const rows = Array.from({ length: 100 }, (_, i) => ({ ...a, sku: String(i + 1) }));
  expect(mergeRows(rows, [{ ...a, sku: '101' }])).toBe(rows);
  expect(reviewRows('101 1', rows, { '101': { ...a, sku: '101' } })[0].issue).toBe('limit');
});
