import type { DeviationKind, SalesDeviations } from '../../entities/sales/sales-deviations';

/** What a tab shows next to its name: how many rows and how much they moved. */
export interface DeviationTabTotal {
  kind: DeviationKind;
  count: number;
  /** Sagging: the sum of the (negative) differences; over the norm: of the gains; rare: what they sold. */
  amount: number;
}

/** Totals of the three tabs from the products report (owner: money cards on the tabs, concept A). */
export function deviationTabTotals(report: SalesDeviations): DeviationTabTotal[] {
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  return [
    {
      kind: 'sagging',
      count: report.sagging.length,
      amount: sum(report.sagging.map((row) => row.difference)),
    },
    {
      kind: 'overNorm',
      count: report.overNorm.length,
      amount: sum(report.overNorm.map((row) => row.difference)),
    },
    { kind: 'rare', count: report.rareTotal, amount: sum(report.rare.map((row) => row.current)) },
  ];
}

export const deviationKindLabels: Record<DeviationKind, string> = {
  sagging: 'Провисання',
  overNorm: 'Понаднорма',
  rare: 'Рідкісні',
};

const plural = new Intl.PluralRules('uk-UA');
const positionWords: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: 'позиція',
  few: 'позиції',
  many: 'позицій',
};

/** «1 позиція», «284 позиції», «58 позицій»: the small count on a tab card. */
export function formatPositions(count: number): string {
  return `${count} ${positionWords[plural.select(count)] ?? 'позицій'}`;
}
