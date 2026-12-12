import { decodeCalculatorStorage, encodeCalculatorStorage } from './calculator-storage-codec';

describe('calculator storage codec', () => {
  it('stores codes, quantities and the last shown prices only', () => {
    const raw = encodeCalculatorStorage(
      [{ code: 1, quantity: 2 }],
      { 1: 96.5 },
      new Date('2026-12-12T10:00:00Z'),
    );
    expect(JSON.parse(raw)).toEqual({
      v: 1,
      entries: [{ code: 1, quantity: 2 }],
      prices: { '1': 96.5 },
      savedAt: '2026-12-12T10:00:00.000Z',
    });
    expect(decodeCalculatorStorage(raw)).toEqual({
      ok: true,
      entries: [{ code: 1, quantity: 2 }],
      prices: { 1: 96.5 },
    });
  });

  it('treats a missing value as an empty calculation', () => {
    expect(decodeCalculatorStorage(null)).toEqual({ ok: true, entries: [], prices: {} });
  });

  it('reports a broken or foreign value', () => {
    expect(decodeCalculatorStorage('{')).toEqual({ ok: false });
    expect(decodeCalculatorStorage('{"v":2,"entries":[]}')).toEqual({ ok: false });
  });

  it('drops invalid entries and prices', () => {
    const raw = JSON.stringify({
      v: 1,
      entries: [
        { code: 1, quantity: 0 },
        { code: 2, quantity: 3 },
      ],
      prices: { 2: 'x', 3: 10 },
    });
    expect(decodeCalculatorStorage(raw)).toEqual({
      ok: true,
      entries: [{ code: 2, quantity: 3 }],
      prices: { 3: 10 },
    });
  });
});
