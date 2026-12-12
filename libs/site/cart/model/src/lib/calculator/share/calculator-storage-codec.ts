import { addCalculatorEntries } from '../lines/calculator-reducer';

import type { CalculatorEntry } from '../lines/calculator-types';

export const CALCULATOR_STORAGE_KEY = 'kedr_order_calculator_v1';

/** Last shown unit price per code; only for the «price changed» note, never for totals or orders. */
export type CalculatorPriceMemory = Record<number, number>;

export type CalculatorStorageDecodeResult =
  { ok: true; entries: CalculatorEntry[]; prices: CalculatorPriceMemory } | { ok: false };

export function encodeCalculatorStorage(
  entries: readonly CalculatorEntry[],
  prices: CalculatorPriceMemory,
  savedAt: Date,
): string {
  return JSON.stringify({ v: 1, entries, prices, savedAt: savedAt.toISOString() });
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export function decodeCalculatorStorage(raw: string | null): CalculatorStorageDecodeResult {
  if (raw === null) return { ok: true, entries: [], prices: {} };
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false };
  }
  if (!isRecord(value) || value.v !== 1 || !Array.isArray(value.entries)) return { ok: false };
  const candidates = value.entries.filter(isRecord).map((entry) => ({
    code: entry.code as number,
    quantity: entry.quantity as number,
  }));
  const prices: CalculatorPriceMemory = {};
  if (isRecord(value.prices)) {
    for (const [code, price] of Object.entries(value.prices)) {
      if (typeof price === 'number' && Number.isFinite(price) && price > 0)
        prices[Number(code)] = price;
    }
  }
  return { ok: true, entries: addCalculatorEntries([], candidates).entries, prices };
}
