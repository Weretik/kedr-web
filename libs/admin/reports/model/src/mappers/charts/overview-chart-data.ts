import type { SalesOverview } from '../../entities/sales/sales-overview';

const shortNames = [
  'січ',
  'лют',
  'бер',
  'кві',
  'тра',
  'чер',
  'лип',
  'сер',
  'вер',
  'жов',
  'лис',
  'гру',
];

/** The line chart «Оборот по місяцях, $» (owner liked it in concept B). */
export interface OverviewChartData {
  labels: string[];
  year: number;
  /** This year's whole months; null where nothing is stored or the month still runs. */
  current: (number | null)[];
  /** The running month scaled to a whole month, joined to the month before: a dotted tail. */
  projection: (number | null)[];
  /** The previous year, null where not stored. */
  lastYear: (number | null)[];
  hasLastYear: boolean;
  /** «Зазвичай»: the median whole month; `mean` the average one (owner 2026-12-17: both). */
  usual: number;
  mean: number;
  /** Index of the chosen month. */
  selected: number;
}

export function overviewChartData(overview: SalesOverview): OverviewChartData {
  const year = Number(overview.month.slice(0, 4));
  const find = (y: number, index: number) =>
    overview.months.find(
      (month) => month.month === `${y}-${String(index + 1).padStart(2, '0')}-01`,
    );
  const current = shortNames.map((_, index) => {
    const month = find(year, index);
    return month && month.isWholeMonth ? month.turnover : null;
  });
  const projection = shortNames.map(() => null as number | null);
  shortNames.forEach((_, index) => {
    const month = find(year, index);
    if (!month || month.isWholeMonth) return;
    projection[index] = month.wholeMonthTurnover;
    if (index > 0 && current[index - 1] !== null) projection[index - 1] = current[index - 1];
  });
  const lastYear = shortNames.map((_, index) => find(year - 1, index)?.wholeMonthTurnover ?? null);
  return {
    labels: [...shortNames],
    year,
    current,
    projection,
    lastYear,
    hasLastYear: lastYear.some((value) => value !== null),
    usual: overview.usualMonthTurnover,
    mean: overview.meanMonthTurnover,
    selected: Number(overview.month.slice(5, 7)) - 1,
  };
}
