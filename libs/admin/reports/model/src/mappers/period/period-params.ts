import { monthPeriod, newestMonthOf, periodYears, yearPeriod } from './period-change';

import type { PeriodMonthOption } from './period-change';
import type { PeriodKind, SalesPeriod } from '../../entities/insights/sales-period';

/** The address keys of the period (R-18): a page that reads them keeps the rest of its values. */
export const periodParamNames = ['period', 'year', 'month', 'from', 'to'] as const;

interface AddressReader {
  get(name: string): string | null;
}

const firstDayPattern = /^\d{4}-\d{2}-01$/;

/**
 * The period from the address, checked against the stored months; whatever is missing or not
 * stored falls back to the default: the newest whole month, or January to it for a year.
 */
export function readPeriod(
  address: AddressReader,
  months: readonly PeriodMonthOption[],
  fallbackKind: PeriodKind = 'month',
): SalesPeriod | null {
  const years = periodYears(months);
  const newestYear = years[0];
  if (newestYear === undefined) return null;
  const kindParam = address.get('period');
  const kind: PeriodKind = kindParam === 'month' || kindParam === 'year' ? kindParam : fallbackKind;
  const isStored = (month: string | null) => months.some((item) => item.month === month);

  if (kind === 'month') {
    const month = address.get('month');
    return monthPeriod(isStored(month) ? (month as string) : newestMonthOf(months, newestYear));
  }

  const yearParam = Number(address.get('year'));
  const year = years.includes(yearParam) ? yearParam : newestYear;
  const fallback = yearPeriod(months, year);
  const toParam = address.get('to');
  const to = isStored(toParam) && toParam?.startsWith(`${year}-`) ? toParam : fallback.to;
  const fromParam = address.get('from') ?? '';
  const from =
    firstDayPattern.test(fromParam) && fromParam.startsWith(`${year}-`) && fromParam <= to
      ? fromParam
      : fallback.from;
  return { kind, year, from, to: to < from ? from : to };
}

/** The address values of a period; a month is written as `month` alone. */
export function periodParams(period: SalesPeriod): Record<string, string> {
  if (period.kind === 'month') return { period: 'month', month: period.to };
  return { period: 'year', year: String(period.year), from: period.from, to: period.to };
}

/** A link to another report page that opens it for the same period (R-18 «Усі →»). */
export function periodLink(
  path: string,
  period: SalesPeriod,
  extra: Record<string, string> = {},
): string {
  return `${path}?${new URLSearchParams({ ...periodParams(period), ...extra }).toString()}`;
}
