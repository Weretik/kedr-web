import type { MonthSales } from '../entities/sales-by-month';
import type { DeviationMeasure, DeviationRow } from '../entities/sales-deviations';

interface DeviationChartInput {
  row: DeviationRow;
  /** The product's sales by month, from «Продажі по місяцях». */
  sales: readonly MonthSales[];
  /** The earlier months «зазвичай» is the average of. */
  comparedMonths: readonly string[];
  month: string;
  measure: DeviationMeasure;
}

/** Bars for the compared months and the month itself, and the «зазвичай» line (R-11). */
export interface DeviationChartData {
  months: string[];
  values: number[];
  usual: number;
}

/** Turnover is read in the row's own currency, so the bars compare like with like. */
export function deviationChartData({
  comparedMonths,
  measure,
  month,
  row,
  sales,
}: DeviationChartInput): DeviationChartData {
  const months = [...comparedMonths].sort().concat(month);
  const values = months.map((item) => {
    const found = sales.find((sale) => sale.month === item);
    if (!found) return 0;
    if (measure === 'quantity') return found.quantity;
    return found.turnover.find((amount) => amount.currency === row.currency)?.amount ?? 0;
  });
  return { months, values, usual: row.usual };
}
