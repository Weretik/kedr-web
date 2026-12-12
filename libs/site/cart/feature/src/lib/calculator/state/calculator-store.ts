import {
  addCalculatorEntries,
  changeCalculatorQuantity,
  removeCalculatorEntry,
} from '@site/cart/model';

import type { CalculatorPersistence } from './calculator-persistence';
import type {
  CalculatorEntry,
  CalculatorLookup,
  CalculatorPriceMemory,
  CalculatorProduct,
} from '@site/cart/model';
import type { CalculatorNotice } from '@site/cart/ui';

type CalculatorUndoState =
  | { kind: 'removed'; entry: CalculatorEntry; index: number; title: string }
  | { kind: 'cleared'; entries: CalculatorEntry[] };

export interface CalculatorSnapshot {
  ready: boolean;
  entries: CalculatorEntry[];
  lookups: Record<number, CalculatorLookup>;
  /** Prices shown in this browser last time, for the «price changed» note only. */
  prices: CalculatorPriceMemory;
  storageOff: boolean;
  shared: { invalid: string[]; previous: CalculatorEntry[] } | null;
  undo: CalculatorUndoState | null;
  notice: CalculatorNotice | null;
  flashCode: number | null;
}

/** The server and the first browser render see the same neutral snapshot; restore() runs after hydration. */
export const SERVER_CALCULATOR_SNAPSHOT: CalculatorSnapshot = {
  ready: false,
  entries: [],
  lookups: {},
  prices: {},
  storageOff: false,
  shared: null,
  undo: null,
  notice: null,
  flashCode: null,
};

/** Lines, lookups, undo and saving of one calculation; it never reads or writes the cart. */
export function createCalculatorStore(persistence: CalculatorPersistence) {
  let snapshot = SERVER_CALCULATOR_SNAPSHOT;
  const listeners = new Set<() => void>();

  const currentPrices = (
    entries: readonly CalculatorEntry[],
    lookups: CalculatorSnapshot['lookups'],
  ) => {
    const prices: CalculatorPriceMemory = {};
    for (const { code } of entries) {
      const lookup = lookups[code];
      if (lookup?.state === 'found' && lookup.product.unitPrice)
        prices[code] = lookup.product.unitPrice;
    }
    return prices;
  };
  const update = (patch: Partial<CalculatorSnapshot>) => {
    snapshot = { ...snapshot, ...patch };
    listeners.forEach((listener) => listener());
  };
  const commit = (entries: CalculatorEntry[], patch: Partial<CalculatorSnapshot> = {}) => {
    const lookups = patch.lookups ?? snapshot.lookups;
    const saved = snapshot.storageOff
      ? false
      : persistence.write(entries, currentPrices(entries, lookups));
    update({ undo: null, notice: null, flashCode: null, ...patch, entries, storageOff: !saved });
  };

  return {
    getSnapshot: () => snapshot,
    getServerSnapshot: () => SERVER_CALCULATOR_SNAPSHOT,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    restore: () => {
      if (snapshot.ready) return;
      const stored = persistence.read();
      const own = stored.ok ? stored.entries : [];
      const fragment = persistence.readFragment();
      snapshot = {
        ...snapshot,
        ready: true,
        prices: stored.ok ? stored.prices : {},
        storageOff: !stored.ok,
      };
      if (!fragment) return update({ entries: own });
      persistence.clearFragment();
      const shared = addCalculatorEntries([], fragment.entries).entries;
      commit(shared, { shared: { invalid: fragment.invalid, previous: own } });
    },
    pendingCodes: () =>
      snapshot.entries.map((entry) => entry.code).filter((code) => !snapshot.lookups[code]),
    applyLookups: (lookups: Record<number, CalculatorLookup>) => {
      const merged = { ...snapshot.lookups, ...lookups };
      commit(snapshot.entries, {
        lookups: merged,
        undo: snapshot.undo,
        notice: snapshot.notice,
        flashCode: snapshot.flashCode,
      });
    },
    retryFailed: () => {
      const lookups = Object.fromEntries(
        Object.entries(snapshot.lookups).filter(([, lookup]) => lookup.state !== 'failed'),
      );
      update({ lookups });
    },
    add: (additions: readonly CalculatorEntry[], products: readonly CalculatorProduct[] = []) => {
      if (!snapshot.ready) return;
      const result = addCalculatorEntries(snapshot.entries, additions);
      const lookups = { ...snapshot.lookups };
      for (const product of products) lookups[product.code] = { state: 'found', product };
      const notice: CalculatorNotice | null = result.skipped
        ? { kind: 'limit', skipped: result.skipped }
        : result.overflow.length
          ? { kind: 'overflow', codes: result.overflow }
          : result.merged.length
            ? { kind: 'merged' }
            : null;
      commit(result.entries, {
        lookups,
        notice,
        flashCode: additions.length === 1 ? (additions[0]?.code ?? null) : null,
      });
    },
    setQuantity: (code: number, quantity: number): boolean => {
      const result = changeCalculatorQuantity(snapshot.entries, code, quantity);
      if (!result.ok) {
        update({ notice: { kind: 'invalid-quantity' } });
        return false;
      }
      commit(result.entries);
      return true;
    },
    remove: (code: number) => {
      const index = snapshot.entries.findIndex((entry) => entry.code === code);
      const entry = snapshot.entries[index];
      if (!entry) return;
      const lookup = snapshot.lookups[code];
      const title = lookup?.state === 'found' ? lookup.product.title : String(code);
      commit(removeCalculatorEntry(snapshot.entries, code), {
        undo: { kind: 'removed', entry, index, title },
      });
    },
    clear: () => {
      if (snapshot.entries.length)
        commit([], { undo: { kind: 'cleared', entries: snapshot.entries }, shared: null });
    },
    undo: () => {
      const undo = snapshot.undo;
      if (!undo) return;
      if (undo.kind === 'cleared') return commit(undo.entries);
      const entries = [...snapshot.entries];
      entries.splice(undo.index, 0, undo.entry);
      commit(entries);
    },
    restoreOwn: () => {
      if (snapshot.shared) commit(snapshot.shared.previous, { shared: null });
    },
    dismissNotice: () => update({ notice: null }),
    /** After a created order the calculation is cleared for good (owner decision 2), like the cart. */
    finishOrder: () => commit([], { shared: null }),
  };
}

export type CalculatorStore = ReturnType<typeof createCalculatorStore>;
