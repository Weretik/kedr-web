import { describe, expect, it } from 'vitest';

import {
  abcClassChange,
  abcClassLabels,
  abcTableTitle,
  formatRowCount,
  formatShare,
} from './abc-classes';

describe('abc classes', () => {
  it('names the three classes the way the owner reads them', () => {
    expect(abcClassLabels).toEqual({ A: 'Головні', B: 'Середні', C: 'Майже без продажів' });
  });

  it('counts products and buyers with the Ukrainian plural', () => {
    expect(formatRowCount(1, 'products')).toBe('1 товар');
    expect(formatRowCount(182, 'products')).toBe('182 товари');
    expect(formatRowCount(96, 'products')).toBe('96 товарів');
    expect(formatRowCount(21, 'buyers')).toBe('21 покупець');
    expect(formatRowCount(3, 'buyers')).toBe('3 покупці');
    expect(formatRowCount(11, 'buyers')).toBe('11 покупців');
  });

  it('titles the table with the class and its count', () => {
    expect(abcTableTitle('A', 96, 'products')).toBe('Клас A: 96 товарів');
  });

  it('shows only a change of class against last year', () => {
    expect(abcClassChange('A', 'B')).toBe('B → A');
    expect(abcClassChange('A', 'A')).toBeNull();
    expect(abcClassChange('C', null)).toBeNull();
  });
});

describe('formatShare', () => {
  it('writes a share with one decimal and a narrow space', () => {
    expect(formatShare(6.84)).toBe('6,8 %');
    expect(formatShare(80)).toBe('80 %');
  });
});
