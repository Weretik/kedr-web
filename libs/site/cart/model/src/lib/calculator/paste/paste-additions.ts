import type { PasteOutcome } from './paste-outcomes';
import type { CalculatorEntry, CalculatorProduct } from '../lines/calculator-types';

/** Entries a paste adds: recognised lines (unavailable ones too, owner decision 4) and chosen ambiguous ones. */
export function pasteAdditions(
  outcomes: readonly PasteOutcome[],
  choices: Readonly<Record<number, number>>,
  skipped: ReadonlySet<number>,
): { entries: CalculatorEntry[]; products: CalculatorProduct[] } {
  const entries: CalculatorEntry[] = [];
  const products: CalculatorProduct[] = [];
  for (const outcome of outcomes) {
    if (skipped.has(outcome.lineNumber)) continue;
    if ('product' in outcome) {
      entries.push({ code: outcome.product.code, quantity: outcome.quantity });
      products.push(outcome.product);
    } else if (outcome.kind === 'ambiguous') {
      const chosen = outcome.choices.find((choice) => choice.code === choices[outcome.lineNumber]);
      if (chosen) {
        entries.push({ code: chosen.code, quantity: outcome.quantity });
        products.push(chosen);
      }
    }
  }
  return { entries, products };
}
