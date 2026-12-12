import {
  addCalculatorEntries,
  changeCalculatorQuantity,
  removeCalculatorEntry,
} from './calculator-reducer';
import { MAX_CALCULATOR_LINES } from './calculator-types';

describe('calculator entries', () => {
  it('adds a new product and merges the same code into one line', () => {
    const first = addCalculatorEntries([], [{ code: 10234, quantity: 20 }]);
    expect(first.entries).toEqual([{ code: 10234, quantity: 20 }]);

    const second = addCalculatorEntries(first.entries, [{ code: 10234, quantity: 30 }]);
    expect(second.entries).toEqual([{ code: 10234, quantity: 50 }]);
    expect(second.merged).toEqual([10234]);
  });

  it('never clips a merge over 1000 and reports it', () => {
    const result = addCalculatorEntries([{ code: 1, quantity: 900 }], [{ code: 1, quantity: 200 }]);
    expect(result.entries).toEqual([{ code: 1, quantity: 900 }]);
    expect(result.overflow).toEqual([1]);
  });

  it('merges duplicates inside one batch', () => {
    const result = addCalculatorEntries(
      [],
      [
        { code: 5, quantity: 2 },
        { code: 5, quantity: 3 },
      ],
    );
    expect(result.entries).toEqual([{ code: 5, quantity: 5 }]);
  });

  it('keeps at most 100 lines and counts what was left', () => {
    const existing = Array.from({ length: 90 }, (_, index) => ({ code: index + 1, quantity: 1 }));
    const additions = Array.from({ length: 20 }, (_, index) => ({
      code: 1000 + index,
      quantity: 1,
    }));
    const result = addCalculatorEntries(existing, additions);
    expect(result.entries).toHaveLength(MAX_CALCULATOR_LINES);
    expect(result.skipped).toBe(10);
  });

  it('ignores invalid entries', () => {
    const result = addCalculatorEntries(
      [],
      [
        { code: 0, quantity: 1 },
        { code: 7, quantity: 0 },
        { code: 8, quantity: 1001 },
        { code: 9, quantity: 2.5 },
      ],
    );
    expect(result.entries).toEqual([]);
    expect(result.invalid).toBe(4);
  });

  it('changes a quantity only to a valid value', () => {
    const entries = [{ code: 1, quantity: 5 }];
    expect(changeCalculatorQuantity(entries, 1, 7)).toEqual({
      ok: true,
      entries: [{ code: 1, quantity: 7 }],
    });
    expect(changeCalculatorQuantity(entries, 1, 0)).toEqual({
      ok: false,
      reason: 'invalid-quantity',
    });
    expect(changeCalculatorQuantity(entries, 1, 1001)).toEqual({
      ok: false,
      reason: 'invalid-quantity',
    });
    expect(changeCalculatorQuantity(entries, 2, 3)).toEqual({ ok: false, reason: 'not-found' });
  });

  it('removes a line by code', () => {
    expect(
      removeCalculatorEntry(
        [
          { code: 1, quantity: 1 },
          { code: 2, quantity: 2 },
        ],
        1,
      ),
    ).toEqual([{ code: 2, quantity: 2 }]);
  });
});
