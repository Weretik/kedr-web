import { MAX_CALCULATOR_LINES } from './calculator-types';
import { isCartQuantity } from '../../cart/quantity';

import type { CalculatorEntry } from './calculator-types';

export interface CalculatorAddResult {
  entries: CalculatorEntry[];
  /** Codes whose quantity was added to an existing line. */
  merged: number[];
  /** Codes whose merge would pass 1000; their line keeps the old quantity. */
  overflow: number[];
  /** Additions left out because the calculation already holds 100 lines. */
  skipped: number;
  invalid: number;
}

export const isCalculatorCode = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0;

/** Adds entries in order, merging by code, never clipping a quantity and never passing 100 lines. */
export function addCalculatorEntries(
  current: readonly CalculatorEntry[],
  additions: readonly CalculatorEntry[],
): CalculatorAddResult {
  const entries = current.map((entry) => ({ ...entry }));
  const merged = new Set<number>();
  const overflow = new Set<number>();
  let skipped = 0;
  let invalid = 0;

  for (const addition of additions) {
    if (!isCalculatorCode(addition.code) || !isCartQuantity(addition.quantity)) {
      invalid += 1;
      continue;
    }
    const existing = entries.find((entry) => entry.code === addition.code);
    if (existing) {
      const sum = existing.quantity + addition.quantity;
      if (isCartQuantity(sum)) {
        existing.quantity = sum;
        if (current.some((entry) => entry.code === addition.code)) merged.add(addition.code);
      } else overflow.add(addition.code);
      continue;
    }
    if (entries.length >= MAX_CALCULATOR_LINES) {
      skipped += 1;
      continue;
    }
    entries.push({ code: addition.code, quantity: addition.quantity });
  }

  return { entries, merged: [...merged], overflow: [...overflow], skipped, invalid };
}

export type CalculatorChangeResult =
  | { ok: true; entries: CalculatorEntry[] }
  | { ok: false; reason: 'invalid-quantity' | 'not-found' };

export function changeCalculatorQuantity(
  current: readonly CalculatorEntry[],
  code: number,
  quantity: number,
): CalculatorChangeResult {
  if (!current.some((entry) => entry.code === code)) return { ok: false, reason: 'not-found' };
  if (!isCartQuantity(quantity)) return { ok: false, reason: 'invalid-quantity' };
  return {
    ok: true,
    entries: current.map((entry) => (entry.code === code ? { code, quantity } : entry)),
  };
}

export function removeCalculatorEntry(
  current: readonly CalculatorEntry[],
  code: number,
): CalculatorEntry[] {
  return current.filter((entry) => entry.code !== code);
}
