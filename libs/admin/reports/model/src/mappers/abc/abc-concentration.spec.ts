import { describe, expect, it } from 'vitest';

import { concentrationParts, top10Grew } from './abc-concentration';

const concentration = {
  top10Share: 46,
  next40Share: 30,
  restShare: 24,
  restCount: 512,
  lastYearTop10Share: 39,
  topBuyers: [],
};

describe('abc concentration', () => {
  it('splits the turnover into the top 10, the next 40 and the rest', () => {
    expect(concentrationParts(concentration)).toEqual([
      { id: 'top', label: 'Топ-10', share: 46 },
      { id: 'next', label: 'Наступні 40', share: 30 },
      { id: 'rest', label: 'Решта 512', share: 24 },
    ]);
  });

  it('warns only when the top 10 took a bigger share than last year', () => {
    expect(top10Grew(concentration)).toBe(true);
    expect(top10Grew({ ...concentration, lastYearTop10Share: 50 })).toBe(false);
    expect(top10Grew({ ...concentration, lastYearTop10Share: null })).toBe(false);
  });
});
