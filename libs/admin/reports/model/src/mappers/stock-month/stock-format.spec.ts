import { describe, expect, it } from 'vitest';

import {
  formatChange,
  formatCover,
  formatDays,
  formatGroups,
  formatPieces,
  formatPerMonth,
  formatSeasonIndex,
} from './stock-format';

describe('stock formats', () => {
  it('writes the months of stock, a long one in years', () => {
    expect(formatCover(12.84)).toBe('12,8 міс');
    expect(formatCover(9)).toBe('9 міс');
    expect(formatCover(130)).toBe('> 10 років');
    expect(formatCover(null)).toBe('—');
  });

  it('writes pieces, per month, days and a change', () => {
    expect(formatPieces(1312)).toBe('1\u202f312 шт');
    expect(formatPieces(-21)).toBe('−21 шт');
    expect(formatPerMonth(13.24)).toBe('13,2 шт/міс');
    expect(formatDays(23)).toBe('23 дні');
    expect(formatDays(5)).toBe('5 днів');
    expect(formatDays(1)).toBe('1 день');
    expect(formatDays(null)).toBe('—');
    expect(formatChange(0.08)).toBe('+8 %');
    expect(formatChange(-0.12)).toBe('−12 %');
    expect(formatChange(null)).toBe('—');
    expect(formatGroups(7)).toBe('7 груп');
    expect(formatGroups(3)).toBe('3 групи');
  });

  it('words a big growth as a ratio, not «+3 850 %» (owner 2026-12-17)', () => {
    expect(formatChange(38.5)).toBe('у 39,5 раза більше');
    expect(formatChange(1)).toBe('у 2,0 раза більше');
    expect(formatChange(0.99)).toBe('+99 %');
    expect(formatChange(-0.95)).toBe('−95 %');
  });

  it('words a season index against a usual month', () => {
    expect(formatSeasonIndex(2.9)).toBe('у 2,9 раза більше');
    expect(formatSeasonIndex(1.12)).toBe('на 12 % більше');
    expect(formatSeasonIndex(0.7)).toBe('на 30 % менше');
    expect(formatSeasonIndex(1.004)).toBe('як звичайно');
  });
});
