import { calculatorLineStatus } from './line-status';

import type {
  CalculatorEntry,
  CalculatorLine,
  CalculatorLookup,
  CalculatorProduct,
  CalculatorPurchaseMode,
} from './calculator-types';
import type { CalculatorPriceMemory } from '../share/calculator-storage-codec';

/** Entries joined with their lookups; a remembered price that differs from today's becomes a note. */
export function buildCalculatorLines(
  entries: readonly CalculatorEntry[],
  lookups: Readonly<Record<number, CalculatorLookup>>,
  purchaseMode: (product: CalculatorProduct) => CalculatorPurchaseMode,
  prices: CalculatorPriceMemory,
): CalculatorLine[] {
  return entries.map((entry) => {
    const lookup = lookups[entry.code];
    const product = lookup?.state === 'found' ? lookup.product : null;
    const status = calculatorLineStatus(lookup, product ? purchaseMode(product) : null);
    const previous = prices[entry.code];
    const changed =
      product?.unitPrice != null && previous !== undefined && previous !== product.unitPrice;
    return { entry, product, status, ...(changed ? { previousUnitPrice: previous } : {}) };
  });
}
