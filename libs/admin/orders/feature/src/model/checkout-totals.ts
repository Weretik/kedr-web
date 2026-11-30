import { currencyGroups } from '@admin/orders/model';

import type { LinePricing, OrderQuote } from '@admin/orders/model';
import type { CurrencyTotalItem } from '@admin/orders/ui';
import type { Currency } from '@admin/shared/money';

export interface CheckoutTotals {
  totals: CurrencyTotalItem[];
  /** Estimated from the known prices; the server quote has not confirmed them yet. */
  preliminary: boolean;
}

/**
 * Totals per currency for the summary: the confirmed quote when there is one, otherwise an estimate
 * from the lines. Lines without a price are left out; currencies are never added together.
 */
export function checkoutTotals(
  quote: OrderQuote | null,
  pricing: readonly LinePricing[],
): CheckoutTotals {
  if (quote) {
    const count = (currency: Currency) =>
      quote.lines.filter((line) => line.currency === currency).length;
    return {
      preliminary: false,
      totals: quote.totals.map((total) => ({ ...total, lineCount: count(total.currency) })),
    };
  }
  return {
    preliminary: true,
    totals: currencyGroups(pricing).flatMap((group) =>
      group.currency
        ? [
            {
              currency: group.currency,
              amount: group.total,
              adjustmentAmount: group.adjustmentAmount,
              lineCount: group.lines.length,
            },
          ]
        : [],
    ),
  };
}
