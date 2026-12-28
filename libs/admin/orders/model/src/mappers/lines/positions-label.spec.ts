import { positionsLabel } from './positions-label';

describe('positionsLabel', () => {
  it('uses the Ukrainian plural forms', () => {
    expect(positionsLabel(1)).toBe('1 позиція');
    expect(positionsLabel(3)).toBe('3 позиції');
    expect(positionsLabel(5)).toBe('5 позицій');
    expect(positionsLabel(11)).toBe('11 позицій');
    expect(positionsLabel(22)).toBe('22 позиції');
  });
});
