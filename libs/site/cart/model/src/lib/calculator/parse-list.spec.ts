import { expect, it } from 'vitest';

import { parseList } from './parse-list';

it.each([' ', '  ', '\t', 'x', 'Х', 'х', 'X', '×', '*', ':', ';', ' - '])('parses %s', (sep) => {
  expect(parseList('\n0012' + sep + '3 шт.')).toEqual([
    { index: 2, raw: '0012' + sep + '3 шт.', sku: '12', quantity: 3 },
  ]);
});
it.each(['12', '2 0', '3 1001', '12 2 3', '22,4', '1 2.1', '22 -2', '0 5', 'abc 1'])(
  'flags %s',
  (raw) => expect(parseList(raw)?.[0].sku).toBeUndefined(),
);
it('bounds before parsing', () => {
  expect(parseList('1 2\n'.repeat(101))).toBeNull();
  expect(parseList('я'.repeat(9000))).toBeNull();
});
