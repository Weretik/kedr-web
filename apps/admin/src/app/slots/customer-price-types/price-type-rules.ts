import type { CustomerDetail } from '@admin/clients/model';
import type { PriceTypeUsage } from '@admin/orders/model';

type Rule = CustomerDetail['categoryPriceTypes'][number];

export interface PriceTypeRuleLine extends Rule {
  /** Lines of the current order priced by this rule. */
  used: number;
}

/** Up to this many rules are shown without folding. */
export const visibleRuleLimit = 4;

/**
 * The customer's category rules for the «Клієнт» card: the rules this order uses first (most lines
 * first), then the rest by category name. With more than four rules the unused ones fold under
 * «Ще N правил».
 */
export function priceTypeRuleLines(
  rules: readonly Rule[],
  usage: PriceTypeUsage,
): { shown: PriceTypeRuleLine[]; folded: PriceTypeRuleLine[] } {
  const lines = rules
    .map((rule) => ({ ...rule, used: usage.byCategory[rule.categoryId] ?? 0 }))
    .sort(
      (a, b) => b.used - a.used || (a.categoryName ?? '').localeCompare(b.categoryName ?? '', 'uk'),
    );
  if (lines.length <= visibleRuleLimit) return { shown: lines, folded: [] };
  return {
    shown: lines.filter((line) => line.used > 0),
    folded: lines.filter((line) => line.used === 0),
  };
}
