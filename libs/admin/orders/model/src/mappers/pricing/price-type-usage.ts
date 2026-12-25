import type { LinePriceType } from './line-pricing';

interface PricedByType {
  priceType: LinePriceType | null;
}

/** How many lines each customer price type priced: by the default type and by each category rule. */
export interface PriceTypeUsage {
  defaultCount: number;
  /** Lines by the category of the customer rule that chose their type. */
  byCategory: Record<number, number>;
}

const typeName = (type: LinePriceType) => type.name ?? `Тип ${type.id}`;

/**
 * The price types of a group of lines for its header: «*ОПТ $» when one type priced them all,
 * otherwise «*ОПТ $ — 2, РОЗНИЦА $ — 1», most used first; null while no line knows its type.
 */
export function priceTypeSummary(lines: readonly PricedByType[]): string | null {
  const counts = new Map<number, { name: string; count: number }>();
  for (const { priceType } of lines) {
    if (!priceType) continue;
    const entry = counts.get(priceType.id) ?? { name: typeName(priceType), count: 0 };
    counts.set(priceType.id, { ...entry, count: entry.count + 1 });
  }
  const entries = [...counts.values()].sort((a, b) => b.count - a.count);
  if (entries.length === 0) return null;
  if (entries.length === 1) return entries[0].name;
  return entries.map(({ name, count }) => `${name} — ${count}`).join(', ');
}

/** Counts lines per customer price type rule, so the client card shows which rules this order uses. */
export function priceTypeUsage(lines: readonly PricedByType[]): PriceTypeUsage {
  const usage: PriceTypeUsage = { defaultCount: 0, byCategory: {} };
  for (const { priceType } of lines) {
    if (!priceType) continue;
    if (priceType.ruleCategoryId === null) usage.defaultCount += 1;
    else
      usage.byCategory[priceType.ruleCategoryId] =
        (usage.byCategory[priceType.ruleCategoryId] ?? 0) + 1;
  }
  return usage;
}
