import { seasonMonthLabels } from './season-heat';
import { formatMonthTitle, formatPercent } from '../texts/report-format';

import type { SeasonalProduct } from '../../entities/insights/seasonality';

const genitive = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];

const short = (month: number) => seasonMonthLabels[(month + 11) % 12] ?? '';

/** «бер–кві»: the two peak months (1–12). */
export function peakLabel(from: number, to: number): string {
  return `${short(from)}–${short(to)}`;
}

/** «до лютого»: buy in the month before the peak. */
export function buyBeforeLabel(month: number): string {
  return `до ${genitive[(month + 11) % 12] ?? ''}`;
}

type SoonProduct = Pick<SeasonalProduct, 'peakFrom' | 'peakTo' | 'peakIndex' | 'buyBefore'>;

/** Months from `current` forward to `month`, both 1–12: 0 for the same month. */
const ahead = (current: number, month: number) => (month - current + 12) % 12;

/**
 * The month to buy before, always ahead of the running one (owner 2026-12-17): the month before the
 * peak while it is still to come, else the coming season start, else its second month.
 */
export function buyMonth(product: SoonProduct, currentMonth: number): number {
  const buy = ahead(currentMonth, product.buyBefore);
  if (buy > 0 && buy < ahead(currentMonth, product.peakFrom)) return product.buyBefore;
  return ahead(currentMonth, product.peakFrom) > 0 ? product.peakFrom : product.peakTo;
}

/** The banner title names the nearest month to buy before, never the running month. */
export function soonTitle(soon: readonly SoonProduct[], currentMonth: number): string {
  const months = soon.map((product) => buyMonth(product, currentMonth));
  const first = [...months].sort((a, b) => ahead(currentMonth, a) - ahead(currentMonth, b))[0];
  return first ? `Скоро сезон — закупити ${buyBeforeLabel(first)}` : 'Скоро сезон';
}

/** «Грудень (неповний)» and its whole-month comparison, or «ще не закінчився» without one. */
export function runningMonthCard(current: { month: number; percent: number | null }) {
  const name = formatMonthTitle(`2000-${String(current.month).padStart(2, '0')}-01`);
  return {
    value: `${name} (неповний)`,
    note:
      current.percent === null
        ? 'ще не закінчився'
        : `зазвичай ${formatPercent(current.percent)} до звичайного місяця`,
  };
}

/** «пік бер–кві · +48 %» on a pill. */
export function soonHint(product: SoonProduct): string {
  const percent = Math.round((product.peakIndex - 1) * 100);
  return `пік ${peakLabel(product.peakFrom, product.peakTo)} · ${formatPercent(percent)}`;
}

/** «2025 – 2026», or «2026»: the years whose whole months the seasons are made of. */
export function dataYearsLabel(first: string | null, last: string | null): string {
  if (!first || !last) return '';
  const from = first.slice(0, 4);
  const to = last.slice(0, 4);
  return from === to ? to : `${from} – ${to}`;
}

const locative = [
  'січні',
  'лютому',
  'березні',
  'квітні',
  'травні',
  'червні',
  'липні',
  'серпні',
  'вересні',
  'жовтні',
  'листопаді',
  'грудні',
];
const at = (month: number) => locative[(month + 11) % 12] ?? '';

/** «у 3,9 раза» / «на 48 %»: how much a peak month beats a usual one, in words (owner 2026-12-17). */
export function timesLabel(index: number): string {
  if (index >= 2) return `у ${index.toFixed(1).replace('.', ',')} раза більше`;
  return `на ${Math.round((index - 1) * 100)} % більше`;
}

/** The sentence over a product's season: «Закупити до січня. У лютому–березні продають у 3,9 раза більше, ніж у звичайний місяць.» */
export function seasonSentence(product: SoonProduct): { buy: string; why: string } {
  const months =
    product.peakFrom === product.peakTo
      ? at(product.peakFrom)
      : `${at(product.peakFrom)}–${at(product.peakTo)}`;
  return {
    buy: buyBeforeLabel(product.buyBefore).replace('до', 'Закупити до') + '.',
    why: `У ${months} продають ${timesLabel(product.peakIndex)}, ніж у звичайний місяць.`,
  };
}
