import { addCalculatorEntries } from '../lines/calculator-reducer';
import { MAX_CALCULATOR_LINES } from '../lines/calculator-types';

import type { CalculatorEntry } from '../lines/calculator-types';

const PREFIX = 'items=';
const PART = /^(\d{1,9})x(\d{1,4})$/;

/** Version 1 of the shared calculation: `items=<code>x<quantity>,…` in the URL fragment. */
export function encodeShareFragment(entries: readonly CalculatorEntry[]): string {
  return PREFIX + entries.map((entry) => `${entry.code}x${entry.quantity}`).join(',');
}

export interface SharedCalculation {
  entries: CalculatorEntry[];
  /** Parts that are not a valid code and quantity, reported like paste problems. */
  invalid: string[];
}

/** Reads a `#items=` fragment; `null` when the fragment is not a shared calculation. */
export function decodeShareFragment(hash: string): SharedCalculation | null {
  const fragment = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!fragment.startsWith(PREFIX)) return null;
  const invalid: string[] = [];
  const parsed: CalculatorEntry[] = [];
  for (const part of decodeURIComponent(fragment.slice(PREFIX.length)).split(',')) {
    if (!part) continue;
    const match = PART.exec(part);
    if (match) parsed.push({ code: Number(match[1]), quantity: Number(match[2]) });
    else invalid.push(part);
  }
  const result = addCalculatorEntries([], parsed.slice(0, MAX_CALCULATOR_LINES * 2));
  const rejected = new Set([...result.overflow]);
  for (const entry of parsed) {
    if (
      entry.code <= 0 ||
      entry.quantity < 1 ||
      entry.quantity > 1000 ||
      rejected.has(entry.code)
    ) {
      invalid.push(`${entry.code}x${entry.quantity}`);
    }
  }
  return { entries: result.entries, invalid };
}
