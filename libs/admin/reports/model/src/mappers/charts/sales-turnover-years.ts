import { formatMonthName } from '../texts/report-format';

import type { SalesMonth } from '../../entities/sales/sales-month';

/** «Оборот по місяцях, $» of «Завантаження даних → Продажі»: twelve month slots of two years. */
export interface SalesTurnoverYears {
  year: number;
  labels: string[];
  /** Whole months of `year`; null for a month not stored or still running. */
  current: (number | null)[];
  /** The running month of `year`, pale; null elsewhere. */
  running: (number | null)[];
  /** The same months a year earlier; null when not stored. */
  lastYear: (number | null)[];
  hasLastYear: boolean;
  hasRunning: boolean;
  /** The running month of `year`, `YYYY-MM-01`, or null. */
  runningMonth: string | null;
}

const slot = (year: number, index: number) => `${year}-${String(index + 1).padStart(2, '0')}-01`;

/**
 * Dollars of every month of the newest stored year next to the year before (spec
 * admin/reports/003 R-36): grey last year, green this year, the running month pale.
 */
export function salesTurnoverYears(months: readonly SalesMonth[]): SalesTurnoverYears | null {
  if (months.length === 0) return null;
  const byMonth = new Map(months.map((item) => [item.month, item]));
  const year = Math.max(...months.map((item) => Number(item.month.slice(0, 4))));
  const slots = Array.from({ length: 12 }, (_value, index) => index);
  const pick = (target: number, index: number, keep: (item: SalesMonth) => boolean) => {
    const item = byMonth.get(slot(target, index));
    return item && keep(item) ? item.dollars : null;
  };
  const lastYear = slots.map((index) => pick(year - 1, index, () => true));
  const running = slots.map((index) => pick(year, index, (item) => !item.isWholeMonth));
  return {
    year,
    labels: slots.map((index) => formatMonthName(slot(year, index))),
    current: slots.map((index) => pick(year, index, (item) => item.isWholeMonth)),
    running,
    lastYear,
    hasLastYear: lastYear.some((value) => value !== null),
    hasRunning: running.some((value) => value !== null),
    runningMonth:
      months.find((item) => !item.isWholeMonth && item.month.startsWith(`${year}-`))?.month ?? null,
  };
}
