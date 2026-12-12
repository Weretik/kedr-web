import type { PasteLine } from './paste-parser';
import type {
  CalculatorLookup,
  CalculatorProduct,
  CalculatorPurchaseMode,
} from '../lines/calculator-types';

/** Up to five products a name may match in a paste. */
export const MAX_PASTE_CHOICES = 5;

export type CalculatorNameLookup =
  { state: 'found'; products: CalculatorProduct[] } | { state: 'failed' };

export interface PasteLookups {
  codes: Record<number, CalculatorLookup>;
  names: Record<string, CalculatorNameLookup>;
}

type Base = { lineNumber: number; raw: string };
type Addable = Base & { product: CalculatorProduct; quantity: number };

export type PasteOutcome =
  | (Addable & { kind: 'recognised' | 'recognised-unavailable' | 'quantity-assumed' })
  | (Addable & { kind: 'merged'; mergedInto: number })
  | (Base & { kind: 'ambiguous'; quantity: number; choices: CalculatorProduct[] })
  | (Base & { kind: 'not-found'; failed?: true })
  | (Base & { kind: 'bad-quantity' })
  | (Base & { kind: 'unreadable' });

function productOf(line: PasteLine, lookups: PasteLookups): PasteOutcome | CalculatorProduct {
  const base = { lineNumber: line.lineNumber, raw: line.raw };
  if (line.kind === 'unreadable') return { ...base, kind: 'unreadable' };
  if (line.quantityIssue) return { ...base, kind: 'bad-quantity' };
  if (line.kind === 'code') {
    const lookup = lookups.codes[line.code];
    if (lookup?.state === 'found') return lookup.product;
    return lookup?.state === 'failed'
      ? { ...base, kind: 'not-found', failed: true }
      : { ...base, kind: 'not-found' };
  }
  const lookup = lookups.names[line.query];
  if (!lookup || lookup.state === 'failed') return { ...base, kind: 'not-found', failed: true };
  if (lookup.products.length === 1) return lookup.products[0];
  if (!lookup.products.length) return { ...base, kind: 'not-found' };
  return {
    ...base,
    kind: 'ambiguous',
    quantity: line.quantity,
    choices: lookup.products.slice(0, MAX_PASTE_CHOICES),
  };
}

/**
 * One outcome per parsed line; a repeated product is merged into its first line. `purchaseMode` is the product
 * purchase policy, passed in by the feature.
 */
export function resolvePasteOutcomes(
  lines: readonly PasteLine[],
  lookups: PasteLookups,
  purchaseMode: (product: CalculatorProduct) => CalculatorPurchaseMode,
): PasteOutcome[] {
  const firstLineOf = new Map<number, number>();
  return lines.map((line) => {
    const found = productOf(line, lookups);
    if ('kind' in found) return found;
    const base = {
      lineNumber: line.lineNumber,
      raw: line.raw,
      product: found,
      quantity: line.kind === 'unreadable' ? 1 : line.quantity,
    };
    const first = firstLineOf.get(found.code);
    if (first !== undefined) return { ...base, kind: 'merged', mergedInto: first };
    firstLineOf.set(found.code, line.lineNumber);
    if (purchaseMode(found) !== 'cart') return { ...base, kind: 'recognised-unavailable' };
    if (line.kind !== 'unreadable' && line.quantityAssumed)
      return { ...base, kind: 'quantity-assumed' };
    return { ...base, kind: 'recognised' };
  });
}
