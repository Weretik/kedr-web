import { describe, expect, it } from 'vitest';

import { fromStatusOptions, toStatusOptions } from './products-status-filter';

describe('products status filter', () => {
  it('reads ticked options from query flags', () => {
    expect(toStatusOptions({})).toEqual([]);
    expect(toStatusOptions({ inStock: true, isSale: true })).toEqual(['inStock', 'isSale']);
    expect(toStatusOptions({ inStock: false, isNew: true })).toEqual(['outOfStock', 'isNew']);
  });

  it('turns any combination into query flags', () => {
    expect(fromStatusOptions(['inStock', 'isSale', 'isNew'])).toEqual({
      inStock: true,
      isSale: true,
      isNew: true,
    });
    expect(fromStatusOptions([])).toEqual({
      inStock: undefined,
      isSale: undefined,
      isNew: undefined,
    });
  });

  it('keeps one availability option, the one ticked last', () => {
    expect(fromStatusOptions(['inStock', 'outOfStock'], ['inStock'])).toMatchObject({
      inStock: false,
    });
    expect(fromStatusOptions(['outOfStock', 'inStock'], ['outOfStock'])).toMatchObject({
      inStock: true,
    });
  });
});
