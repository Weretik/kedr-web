import { describe, expect, it } from 'vitest';

import {
  formatBuyers,
  formatProducts,
  formatSubjectCount,
  formatWholeDollars,
} from './insight-text';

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

  it('writes whole dollars with a narrow space and a sign when asked', () => {
    expect(formatWholeDollars(12340)).toBe('12\u202f340 $');
    expect(formatWholeDollars(-52000, true)).toBe('−52\u202f000 $');
    expect(formatWholeDollars(96210.4, true)).toBe('+96\u202f210 $');
    expect(formatWholeDollars(0, true)).toBe('0 $');
  });
});
