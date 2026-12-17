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
