import { seasonMonthLabels } from './season-heat';
import { formatPercent } from '../texts/report-format';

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

/** The banner title takes the product whose peak comes first. */
export function soonTitle(soon: readonly SoonProduct[]): string {
  // «Soon» spans two months, so December comes before January.
  const late = soon.some((product) => product.peakFrom >= 11);
  const order = (product: SoonProduct) =>
    product.peakFrom + (late && product.peakFrom <= 2 ? 12 : 0);
  const first = [...soon].sort((a, b) => order(a) - order(b))[0];
  return first ? `Скоро сезон — закупити ${buyBeforeLabel(first.buyBefore)}` : 'Скоро сезон';
}

/** «пік бер–кві · +48 %» on a pill. */
export function soonHint(product: SoonProduct): string {
  const percent = Math.round((product.peakIndex - 1) * 100);
  return `пік ${peakLabel(product.peakFrom, product.peakTo)} · ${formatPercent(percent)}`;
}

/** «2025 + 2026»: the years whose whole months the seasons are made of. */
export function dataYearsLabel(first: string | null, last: string | null): string {
  if (!first || !last) return '';
  const from = Number(first.slice(0, 4));
  const to = Number(last.slice(0, 4));
  return Array.from({ length: to - from + 1 }, (_, index) => from + index).join(' + ');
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
