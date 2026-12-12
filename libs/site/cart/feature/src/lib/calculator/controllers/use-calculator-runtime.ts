'use client';

import { buildCalculatorLines, getCalculatorTotals } from '@site/cart/model';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';

import { calculatorPurchaseMode } from './calculator-actions';
import { createCalculatorOrder } from '../state/calculator-order';
import { createCalculatorPersistence } from '../state/calculator-persistence';
import { createCalculatorStore } from '../state/calculator-store';

import type { CalculatorActions } from './calculator-actions';
import type { CalculatorLookup } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

/** Owns the calculation and order stores of this page, restores them after hydration and loads missing products. */
export function useCalculatorRuntime(locale: Locale, actions: CalculatorActions) {
  const [persistence] = useState(() => createCalculatorPersistence(() => window));
  const [store] = useState(() => createCalculatorStore(persistence));
  const [order] = useState(() => createCalculatorOrder(actions.submit));
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const orderSnapshot = useSyncExternalStore(
    order.subscribe,
    order.getSnapshot,
    order.getServerSnapshot,
  );
  const loading = useRef(new Set<number>());

  useEffect(() => store.restore(), [store]);

  const pending = snapshot.ready
    ? store.pendingCodes().filter((code) => !loading.current.has(code))
    : [];
  const pendingKey = pending.join(',');
  useEffect(() => {
    if (!pendingKey) return;
    const codes = pendingKey.split(',').map(Number);
    codes.forEach((code) => loading.current.add(code));
    void actions
      .lookup({ locale, codes, names: [] })
      .catch(() => null)
      .then((answer) => {
        const failed: CalculatorLookup = { state: 'failed' };
        const lookups = Object.fromEntries(
          codes.map((code) => [code, answer?.codes[code] ?? failed]),
        );
        codes.forEach((code) => loading.current.delete(code));
        store.applyLookups(lookups);
      });
  }, [actions, locale, pendingKey, store]);

  const lines = useMemo(
    () =>
      buildCalculatorLines(
        snapshot.entries,
        snapshot.lookups,
        calculatorPurchaseMode,
        snapshot.prices,
      ),
    [snapshot.entries, snapshot.lookups, snapshot.prices],
  );
  const totals = useMemo(() => getCalculatorTotals(lines), [lines]);

  const submit = async () => {
    await order.submit(lines);
    if (order.getSnapshot().receipt) store.finishOrder();
  };

  return { store, order, persistence, snapshot, orderSnapshot, lines, totals, submit };
}

export type CalculatorRuntime = ReturnType<typeof useCalculatorRuntime>;
