import { currencies } from '@admin/shared/money';

import type { Currency } from '@admin/shared/money';

/** What grouping needs from a line: its currency (null while unknown or without a price) and amount. */
export interface CurrencyLine {
  currency: Currency | null;
  lineAmount: number | null;
  quantity: number;
  priceAdjustment?: number;
}

/** Lines of one currency with their own total; `currency: null` holds lines without a price. */
export interface CurrencyGroup<T extends CurrencyLine> {
  currency: Currency | null;
  lines: T[];
  /** Sum of the line amounts; null while a line has no amount yet. */
  total: number | null;
  /** Sum of discounts (negative) and markups (positive) over all units. */
  adjustmentAmount: number;
}

const cents = (value: number) => Math.round(value * 100) / 100;

/**
 * Splits lines by currency: lines without a price first, then hryvnias, then dollars. Each group is
 * totalled on its own; amounts in different currencies are never added together.
 */
export function currencyGroups<T extends CurrencyLine>(lines: readonly T[]): CurrencyGroup<T>[] {
  return [null, ...currencies]
    .map((currency) => lines.filter((line) => line.currency === currency))
    .filter((group) => group.length > 0)
    .map((group) => ({
      currency: group[0].currency,
      lines: group,
      total: group.every((line) => line.lineAmount !== null)
        ? cents(group.reduce((sum, line) => sum + (line.lineAmount ?? 0), 0))
        : null,
      adjustmentAmount: cents(
        group.reduce((sum, line) => sum + (line.priceAdjustment ?? 0) * line.quantity, 0),
      ),
    }));
}

/** True when the checkout becomes two orders: one in hryvnias and one in dollars. */
export const isSplitCheckout = (groups: readonly CurrencyGroup<CurrencyLine>[]): boolean =>
  groups.filter((group) => group.currency !== null).length > 1;
