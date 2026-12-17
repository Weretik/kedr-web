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

/** The strongest, the weakest and the given (current) month of the general season. */
export function seasonFigures(overall: readonly number[], currentMonth: number) {
  const months = overall.map((index, month) => ({ month: month + 1, percent: percentOf(index) }));
  const sorted = [...months].sort((a, b) => b.percent - a.percent);
  return {
    strongest: sorted[0] ?? null,
    weakest: sorted[sorted.length - 1] ?? null,
    current: months[currentMonth - 1] ?? null,
  };
}
