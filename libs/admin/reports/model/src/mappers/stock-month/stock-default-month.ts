import type { PeriodMonthOption } from '../period/period-change';

/** The stored movement months as options of the month bar, oldest first. */
export function stockMonthOptions(
  months: readonly { month: string; isPartial: boolean }[],
): PeriodMonthOption[] {
  return months
    .filter((item) => !item.isPartial)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((item) => ({ month: item.month, isWholeMonth: !item.isPartial }));
}

/**
 * The default month of a «Склад» page (spec admin/reports/003 R-26): the newest whole month of the
 * current year, else the newest whole month stored, else whatever is stored.
 */
export function defaultStockMonth(options: readonly PeriodMonthOption[], today: string): string {
  const whole = options.filter((item) => item.isWholeMonth);
  const ofYear = whole.filter((item) => item.month.startsWith(today.slice(0, 4)));
  const last = <T>(items: readonly T[]) => items[items.length - 1];
  return (last(ofYear) ?? last(whole) ?? last(options))?.month ?? '';
}

/** The month from the address when it is stored, otherwise the default. */
export function readStockMonth(
  raw: string | null,
  options: readonly PeriodMonthOption[],
  today: string,
): string {
  return options.some((item) => item.month === raw)
    ? (raw as string)
    : defaultStockMonth(options, today);
}

/** Another year in the month bar: the same calendar month when stored, else its newest whole month. */
export function changeStockYear(
  options: readonly PeriodMonthOption[],
  month: string,
  year: number,
): string {
  const ofYear = options.filter((item) => item.month.startsWith(`${year}-`));
  const same = `${year}${month.slice(4)}`;
  if (ofYear.some((item) => item.month === same && item.isWholeMonth)) return same;
  const whole = ofYear.filter((item) => item.isWholeMonth);
  return (whole[whole.length - 1] ?? ofYear[ofYear.length - 1])?.month ?? month;
}
