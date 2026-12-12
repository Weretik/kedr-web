import { createCalculatorStore } from './calculator-store';

import type { CalculatorPersistence } from './calculator-persistence';
import type { CalculatorEntry, CalculatorProduct } from '@site/cart/model';

const product = (code: number, extra: Partial<CalculatorProduct> = {}): CalculatorProduct => ({
  code,
  title: `P${code}`,
  slug: `p-${code}`,
  unitPrice: 10,
  inStock: true,
  ...extra,
});

const persistence = (
  stored: CalculatorEntry[] = [],
  hash: CalculatorEntry[] | null = null,
  ok = true,
) => {
  const fake = {
    read: vi.fn(() =>
      ok ? { ok: true as const, entries: stored, prices: { 1: 8 } } : { ok: false as const },
    ),
    write: vi.fn(() => ok),
    readFragment: vi.fn(() => (hash ? { entries: hash, invalid: [] } : null)),
    clearFragment: vi.fn(),
    shareUrl: vi.fn(() => 'url'),
  } satisfies CalculatorPersistence;
  return fake;
};

describe('calculator store', () => {
  it('starts neutral on the server and restores the saved calculation in the browser', () => {
    const saved = persistence([{ code: 1, quantity: 2 }]);
    const store = createCalculatorStore(saved);
    expect(store.getSnapshot().ready).toBe(false);
    store.restore();
    expect(store.getSnapshot()).toMatchObject({
      ready: true,
      entries: [{ code: 1, quantity: 2 }],
      prices: { 1: 8 },
      storageOff: false,
    });
    expect(store.pendingCodes()).toEqual([1]);
  });

  it('lets a shared link win once, saves it and can return the own calculation', () => {
    const saved = persistence([{ code: 1, quantity: 2 }], [{ code: 9, quantity: 4 }]);
    const store = createCalculatorStore(saved);
    store.restore();
    expect(store.getSnapshot().entries).toEqual([{ code: 9, quantity: 4 }]);
    expect(store.getSnapshot().shared).toMatchObject({ invalid: [] });
    expect(saved.clearFragment).toHaveBeenCalled();
    store.restoreOwn();
    expect(store.getSnapshot()).toMatchObject({
      entries: [{ code: 1, quantity: 2 }],
      shared: null,
    });
  });

  it('works from memory when storage is blocked', () => {
    const store = createCalculatorStore(persistence([], null, false));
    store.restore();
    store.add([{ code: 3, quantity: 1 }]);
    expect(store.getSnapshot()).toMatchObject({
      storageOff: true,
      entries: [{ code: 3, quantity: 1 }],
    });
  });

  it('adds with known products, merges repeats with a notice and saves current prices', () => {
    const saved = persistence();
    const store = createCalculatorStore(saved);
    store.restore();
    store.add([{ code: 5, quantity: 2 }], [product(5, { unitPrice: 12 })]);
    expect(store.getSnapshot()).toMatchObject({ flashCode: 5, notice: null });
    expect(store.pendingCodes()).toEqual([]);
    store.add([{ code: 5, quantity: 3 }]);
    expect(store.getSnapshot()).toMatchObject({
      entries: [{ code: 5, quantity: 5 }],
      notice: { kind: 'merged' },
    });
    expect(saved.write).toHaveBeenLastCalledWith([{ code: 5, quantity: 5 }], { 5: 12 });
    store.add([{ code: 5, quantity: 999 }]);
    expect(store.getSnapshot()).toMatchObject({
      entries: [{ code: 5, quantity: 5 }],
      notice: { kind: 'overflow', codes: [5] },
    });
  });

  it('keeps the last quantity when a typed one is invalid', () => {
    const store = createCalculatorStore(persistence([{ code: 1, quantity: 2 }]));
    store.restore();
    expect(store.setQuantity(1, 1001)).toBe(false);
    expect(store.getSnapshot()).toMatchObject({
      entries: [{ code: 1, quantity: 2 }],
      notice: { kind: 'invalid-quantity' },
    });
    expect(store.setQuantity(1, 7)).toBe(true);
  });

  it('undoes one removal or a clear until the next change', () => {
    const store = createCalculatorStore(
      persistence([
        { code: 1, quantity: 2 },
        { code: 2, quantity: 1 },
      ]),
    );
    store.restore();
    store.remove(1);
    expect(store.getSnapshot().undo).toMatchObject({ kind: 'removed' });
    store.undo();
    expect(store.getSnapshot().entries.map((entry) => entry.code)).toEqual([1, 2]);
    store.clear();
    expect(store.getSnapshot()).toMatchObject({ entries: [], undo: { kind: 'cleared' } });
    store.undo();
    expect(store.getSnapshot().entries).toHaveLength(2);
    store.remove(2);
    store.setQuantity(1, 3);
    expect(store.getSnapshot().undo).toBeNull();
  });

  it('applies lookups, retries only failed codes and clears for good after an order', () => {
    const store = createCalculatorStore(
      persistence([
        { code: 1, quantity: 2 },
        { code: 2, quantity: 1 },
      ]),
    );
    store.restore();
    store.applyLookups({ 1: { state: 'found', product: product(1) }, 2: { state: 'failed' } });
    expect(store.pendingCodes()).toEqual([]);
    store.retryFailed();
    expect(store.pendingCodes()).toEqual([2]);
    store.finishOrder();
    expect(store.getSnapshot()).toMatchObject({ entries: [], undo: null });
  });

  it('notifies subscribers and ignores changes before restore', () => {
    const store = createCalculatorStore(persistence());
    const listener = vi.fn();
    store.subscribe(listener);
    store.add([{ code: 1, quantity: 1 }]);
    expect(listener).not.toHaveBeenCalled();
    store.restore();
    expect(listener).toHaveBeenCalled();
  });
});
