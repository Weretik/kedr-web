import { describe, expect, it } from 'vitest';

import { abcClassChange, abcClassLabels, abcTableTitle, formatShare } from './abc-classes';

describe('abc classes', () => {
  it('names the three classes the way the owner reads them', () => {
    expect(abcClassLabels).toEqual({ A: 'Головні', B: 'Середні', C: 'Майже без продажів' });
  });

  it('titles the table with the class, its period and its count', () => {
    const year = { kind: 'year', year: 2026, from: '2026-01-01', to: '2026-11-01' } as const;
    expect(abcTableTitle('A', 96, 'products', year)).toBe('Клас A за 2026: 96 товарів');
    expect(abcTableTitle('B', 3, 'buyers', { ...year, kind: 'month', from: '2026-11-01' })).toBe(
      'Клас B за листопад: 3 покупці',
    );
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
