import { formatAmount, formatQuantity, formatSalesMonth } from './report-format';

import type { DeviationMeasure, DeviationRow } from '../entities/sales-deviations';

/** Pieces, or money in the row currency for turnover. */
export function formatDeviationValue(
  value: number,
  row: Pick<DeviationRow, 'currency'>,
  measure: DeviationMeasure,
): string {
  return measure === 'turnover'
    ? formatAmount(value, row.currency ?? 'UAH')
    : formatQuantity(value);
}

/** «+12», «−60,00 USD»: the difference with its sign. */
export function formatDeviationDifference(
  row: Pick<DeviationRow, 'currency' | 'difference'>,
  measure: DeviationMeasure,
): string {
  const text = formatDeviationValue(Math.abs(row.difference), row, measure);
  if (row.difference > 0) return `+${text}`;
  return row.difference < 0 ? `−${text}` : text;
}

/**
 * How the page counts, in plain words (owner 2026-12-16: the logic must be clear): what «Зазвичай»
 * is made of, then what sagging, over the norm and rare mean with this threshold.
 */
export function describeUsual(comparedMonths: readonly string[], threshold: number): string[] {
  const first = comparedMonths[0];
  const last = comparedMonths[comparedMonths.length - 1];
  const range = first && last ? ` (${formatSalesMonth(first)} – ${formatSalesMonth(last)})` : '';
  return [
    `«Зазвичай» — скільки товару в середньому продають за місяць. Беремо ${comparedMonths.length} інших завантажених місяців${range}; місяць без продажів рахуємо як 0, неповний місяць перераховуємо на повний.`,
    `Провисання — цього місяця продали на ${threshold} % і більше менше, ніж зазвичай.`,
    `Понаднормові продажі — цього місяця продали на ${threshold} % і більше більше, ніж зазвичай.`,
    'Рідкісні — товари, що продавались менше ніж у половині цих місяців: їх не порівнюємо з порогом.',
  ];
}
