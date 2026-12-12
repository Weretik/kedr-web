import {
  CALCULATOR_STORAGE_KEY,
  decodeCalculatorStorage,
  decodeShareFragment,
  encodeCalculatorStorage,
  encodeShareFragment,
} from '@site/cart/model';

import type { CalculatorEntry, CalculatorPriceMemory, SharedCalculation } from '@site/cart/model';

export interface CalculatorBrowser {
  localStorage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
  location: { hash: string; pathname: string; search: string; origin?: string };
  history: { state: unknown; replaceState: (state: unknown, unused: string, url: string) => void };
}

export type CalculatorStoredRead =
  { ok: true; entries: CalculatorEntry[]; prices: CalculatorPriceMemory } | { ok: false };

export interface CalculatorPersistence {
  read(): CalculatorStoredRead;
  write(entries: readonly CalculatorEntry[], prices: CalculatorPriceMemory): boolean;
  readFragment(): SharedCalculation | null;
  clearFragment(): void;
  shareUrl(entries: readonly CalculatorEntry[]): string;
}

/** Browser adapter: the calculation under its own key (the cart's `cart_v1` is never touched) and the `#items=` link. */
export function createCalculatorPersistence(
  resolve: () => CalculatorBrowser,
): CalculatorPersistence {
  return {
    read: () => {
      try {
        const decoded = decodeCalculatorStorage(
          resolve().localStorage.getItem(CALCULATOR_STORAGE_KEY),
        );
        // A damaged or older value is not worth an error for a calculator: it starts empty.
        return decoded.ok ? decoded : { ok: true, entries: [], prices: {} };
      } catch {
        return { ok: false };
      }
    },
    write: (entries, prices) => {
      try {
        const storage = resolve().localStorage;
        if (entries.length)
          storage.setItem(
            CALCULATOR_STORAGE_KEY,
            encodeCalculatorStorage(entries, prices, new Date()),
          );
        else storage.removeItem(CALCULATOR_STORAGE_KEY);
        return true;
      } catch {
        return false;
      }
    },
    readFragment: () => decodeShareFragment(resolve().location.hash),
    clearFragment: () => {
      const { location, history } = resolve();
      history.replaceState(history.state, '', `${location.pathname}${location.search}`);
    },
    shareUrl: (entries) => {
      const { location } = resolve();
      return `${location.origin ?? ''}${location.pathname}#${encodeShareFragment(entries)}`;
    },
  };
}
