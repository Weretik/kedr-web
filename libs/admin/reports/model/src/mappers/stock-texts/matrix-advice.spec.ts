import { matrixAdvice, matrixRowAdvice } from './matrix-advice';

describe('matrixAdvice', () => {
  it('keeps the steady important products and orders the rare ones', () => {
    expect(matrixAdvice('A', 'even')).toEqual({ label: 'тримати завжди', tone: 'good' });
    expect(matrixAdvice('C', 'rare')).toEqual({ label: 'під замовлення або вивести', tone: 'bad' });
  });
});

describe('matrixRowAdvice', () => {
  const row = {
    class: 'A',
    stability: 'even',
    average: 41.6,
    median: 41.6,
    toOrder: false,
  } as const;

  it('names the minimum for a product to keep always', () => {
    expect(matrixRowAdvice(row).label).toBe('тримати завжди: мінімум 42 шт');
  });

  it('says a product already goes to order', () => {
    expect(matrixRowAdvice({ ...row, toOrder: true })).toEqual({
      label: 'під замовлення — так і є',
      tone: 'info',
    });
  });

  it('gives the cell advice to the others', () => {
    expect(matrixRowAdvice({ ...row, stability: 'jumps' }).label).toBe('тримати із запасом');
  });
});
