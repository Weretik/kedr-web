import { formatPercent } from '../texts/report-format';

/** A month of a product: strong (≥ +25 %), above the mean, or weak (backend R-20). */
export type HeatLevel = 'strong' | 'above' | 'weak';

export interface HeatCell {
  level: HeatLevel;
  /** «+52 %» on a strong month only (less text). */
  text: string;
}

const percentOf = (index: number) => Math.round((index - 1) * 100);

export function heatCell(index: number): HeatCell {
  if (index >= 1.25) return { level: 'strong', text: formatPercent(percentOf(index)) };
  return { level: index >= 1 ? 'above' : 'weak', text: '' };
}

/** A bar of «Загальний сезон»: green from +10 %, pale green above the average, grey below. */
export interface OverallBar {
  label: string;
  percent: number;
  level: 'strong' | 'above' | 'below';
  text: string;
}

export const seasonMonthLabels = [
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
] as const;

export function overallBars(overall: readonly number[]): OverallBar[] {
  return seasonMonthLabels.map((label, month) => {
    const percent = percentOf(overall[month] ?? 0);
    const level = percent >= 10 ? 'strong' : percent >= 0 ? 'above' : 'below';
    return { label, percent, level, text: formatPercent(percent) };
  });
}

/** A month of «Загальний сезон» for a card: «вересень», «+22 % до середнього». */
export interface SeasonMonthFigure {
  month: number;
  percent: number;
}

const allMonths = new Set(Array.from({ length: 12 }, (_, index) => index + 1));

/** Calendar months (1–12) with at least one whole stored month between the first and the last. */
export function wholeCalendarMonths(first: string | null, last: string | null): Set<number> {
  if (!first || !last) return new Set();
  const start = Number(first.slice(0, 4)) * 12 + Number(first.slice(5, 7)) - 1;
  const end = Number(last.slice(0, 4)) * 12 + Number(last.slice(5, 7)) - 1;
  const months = new Set<number>();
  for (let at = start; at <= end && months.size < 12; at++) months.add((at % 12) + 1);
  return months;
}

/** The running month: `percent` is its whole-month index, null when no whole month of it is stored. */
export interface RunningMonthFigure {
  month: number;
  percent: number | null;
}

export interface SeasonFigures {
  strongest: SeasonMonthFigure | null;
  weakest: SeasonMonthFigure | null;
  current: RunningMonthFigure | null;
}

/**
 * The strongest and the weakest month of the general season and the running month (owner
 * 2026-12-17): the running month is incomplete, so it is never the strongest or the weakest; it
 * compares on the whole stored months of the same calendar month, or not at all.
 */
export function seasonFigures(
  overall: readonly number[],
  currentMonth: number,
  whole: ReadonlySet<number> = allMonths,
): SeasonFigures {
  const months = overall.map((index, month) => ({ month: month + 1, percent: percentOf(index) }));
  const ranked = months
    .filter((figure) => figure.month !== currentMonth && whole.has(figure.month))
    .sort((a, b) => b.percent - a.percent);
  const running = months[currentMonth - 1];
  return {
    strongest: ranked[0] ?? null,
    weakest: ranked.length > 1 ? (ranked[ranked.length - 1] ?? null) : null,
    current: running
      ? { month: running.month, percent: whole.has(running.month) ? running.percent : null }
      : null,
  };
}
