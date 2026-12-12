import { parsePastedList } from './paste-parser';

const one = (raw: string) => parsePastedList(raw).lines[0];

describe('pasted list parser', () => {
  it.each([
    ['12345 20', 12345, 20],
    ['12345 - 20', 12345, 20],
    ['12345;20', 12345, 20],
    ['12345,20', 12345, 20],
    ['12345\t20', 12345, 20],
    ['12345 x20', 12345, 20],
    ['12345 х 20', 12345, 20],
    ['12345*20', 12345, 20],
    ['12345 20 шт', 12345, 20],
    ['1. 12345 x 20 шт', 12345, 20],
    ['1) 12345 20', 12345, 20],
    ['арт. 12345 — 20 шт.', 12345, 20],
    ['Артикул 12345 = 20 штук', 12345, 20],
    ['код 12345 20 pcs', 12345, 20],
  ])('reads %j as code and quantity', (raw, code, quantity) => {
    expect(one(raw)).toMatchObject({ kind: 'code', code, quantity });
  });

  it('assumes quantity 1 when a line has only a code', () => {
    expect(one('12345')).toMatchObject({
      kind: 'code',
      code: 12345,
      quantity: 1,
      quantityAssumed: true,
    });
  });

  it.each(['12345 0', '12345 2,5', '12345 2.5', '12345 1500'])(
    'reports a bad quantity in %j',
    (raw) => {
      expect(one(raw)).toMatchObject({ kind: 'code', code: 12345, quantityIssue: true });
    },
  );

  it('reads a line without a code as a name search with its quantity', () => {
    expect(one('ручка Apecs 20')).toMatchObject({
      kind: 'name',
      query: 'ручка Apecs',
      quantity: 20,
    });
    expect(one('Ручка Cali')).toMatchObject({
      kind: 'name',
      query: 'Ручка Cali',
      quantity: 1,
      quantityAssumed: true,
    });
  });

  it('marks lines it cannot read', () => {
    expect(one('шт')).toMatchObject({ kind: 'unreadable' });
    expect(one('--')).toMatchObject({ kind: 'unreadable' });
  });

  it('skips empty lines, keeps line numbers and reads at most 100 lines', () => {
    const text = [
      '10 1',
      '',
      '  ',
      ...Array.from({ length: 130 }, (_, index) => `${index + 100} 2`),
    ].join('\n');
    const result = parsePastedList(text);
    expect(result.lines).toHaveLength(100);
    expect(result.lines[0]).toMatchObject({ lineNumber: 1, raw: '10 1' });
    expect(result.lines[1].lineNumber).toBe(4);
    expect(result.truncated).toBe(31);
  });
});
