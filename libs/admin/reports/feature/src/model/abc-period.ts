import { formatMonthTitle, formatSalesMonth } from '@admin/reports/model';

import type { SalesMonth } from '@admin/reports/model';

/** The period keys of the address (spec R-18): `period`, `year`, `month`, `from`, `to`. */
export interface PeriodParams {
  period: string;
  year: string;
  month: string;
  from: string;
  to: string;
}

/** First days of the first and the last month. */
export interface ReportPeriod {
  from: string;
  to: string;
  year: number;
}

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const firstDay = (date: string) => `${date.slice(0, 7)}-01`;
const monthOf = (year: number, month: number) => `${year}-${String(month).padStart(2, '0')}-01`;

export const storedYearsOf = (months: readonly SalesMonth[]): number[] =>
  [...new Set(months.map((item) => Number(item.month.slice(0, 4))))].sort((a, b) => b - a);

/** January to the newest whole month of the year (or its newest stored month, or December). */
function wholeYear(year: number, months: readonly SalesMonth[]): ReportPeriod {
  const ofYear = months.filter((item) => item.month.startsWith(`${year}-`));
  const whole = ofYear.filter((item) => item.isWholeMonth);
  const last = whole[whole.length - 1] ?? ofYear[ofYear.length - 1];
  return { from: monthOf(year, 1), to: last?.month ?? monthOf(year, 12), year };
}

/**
 * The period of a page from the address, or the default: January to the newest whole month of the
 * newest year. TODO(merge): use the shared period model of PeriodBar.
 */
export function abcPeriod(
  params: PeriodParams,
  months: readonly SalesMonth[],
): ReportPeriod | null {
  if (datePattern.test(params.from) && datePattern.test(params.to) && params.from <= params.to)
    return {
      from: firstDay(params.from),
      to: firstDay(params.to),
      year: Number(params.to.slice(0, 4)),
    };
  if (months.length === 0) return null;
  const year = Number(params.year) || storedYearsOf(months)[0] || 0;
  if (params.period === 'month') {
    if (datePattern.test(params.month))
      return { from: firstDay(params.month), to: firstDay(params.month), year };
    const number = Number(params.month);
    if (number >= 1 && number <= 12)
      return { from: monthOf(year, number), to: monthOf(year, number), year };
  }
  return wholeYear(year, months);
}

/** «Січень – листопад 2026», «Листопад 2026». */
export function abcPeriodLabel(period: ReportPeriod): string {
  if (period.from === period.to) return formatSalesMonth(period.from);
  return `${formatMonthTitle(period.from)} – ${formatMonthTitle(period.to).toLowerCase()} ${period.year}`;
}
