import type {
  CalculatorLineStatus,
  CalculatorLookup,
  CalculatorPurchaseMode,
} from './calculator-types';

/** Status of a line from its lookup; the purchase mode comes from the product purchase policy. */
export function calculatorLineStatus(
  lookup: CalculatorLookup | undefined,
  mode: CalculatorPurchaseMode | null,
): CalculatorLineStatus {
  if (!lookup) return 'loading';
  if (lookup.state === 'missing') return 'not-public';
  if (lookup.state === 'failed') return 'lookup-failed';
  if (mode === 'request-stock') return 'out-of-stock';
  if (mode === 'request-price') return 'no-price';
  return 'orderable';
}
