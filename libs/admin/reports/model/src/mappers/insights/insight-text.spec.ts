import { describe, expect, it } from 'vitest';

import { formatBuyers, formatProducts, formatSubjectCount } from './insight-text';

describe('insight texts', () => {
  it('counts products and buyers in Ukrainian', () => {
    expect(formatProducts(1)).toBe('1 товар');
    expect(formatProducts(214)).toBe('214 товарів');
    expect(formatProducts(3)).toBe('3 товари');
    expect(formatBuyers(38)).toBe('38 покупців');
    expect(formatBuyers(2)).toBe('2 покупці');
    expect(formatBuyers(21)).toBe('21 покупець');
    expect(formatSubjectCount(5, 'buyers')).toBe('5 покупців');
  });
});
