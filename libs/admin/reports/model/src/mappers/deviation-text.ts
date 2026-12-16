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

/** What «Зазвичай» means for the chosen month and threshold. */
export function describeUsual(comparedMonths: readonly string[], threshold: number): string {
  const first = comparedMonths[0];
  const last = comparedMonths[comparedMonths.length - 1];
  const range = first && last ? ` (${formatSalesMonth(first)} – ${formatSalesMonth(last)})` : '';
  return `«Зазвичай» — середнє за ${comparedMonths.length} попередніх місяців${range}; поріг ${threshold} %.`;
}
