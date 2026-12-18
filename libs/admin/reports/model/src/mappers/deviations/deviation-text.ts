import { formatDollars, formatQuantity, formatSalesMonth } from '../texts/report-format';

import type {
  ComparisonBase,
  DeviationItem,
  DeviationMeasure,
  DeviationSubject,
} from '../../entities/sales/sales-deviations';

/** Pieces, or whole dollars for turnover (owner 2026-12-16: no hryvnias). */
export function formatDeviationValue(value: number, measure: DeviationMeasure): string {
  return measure === 'turnover' ? formatDollars(value) : formatQuantity(value);
}

/** «+12», «−60 $»: the difference with its sign. */
export function formatDeviationDifference(difference: number, measure: DeviationMeasure): string {
  const text = formatDeviationValue(Math.abs(difference), measure);
  if (difference > 0) return `+${text}`;
  return difference < 0 ? `−${text}` : text;
}

/**
 * How the page counts, in plain words (owner 2026-12-16: the logic must be clear): what «Зазвичай»
 * is made of, then what sagging, over the norm and rare mean with this threshold.
 */
export function describeUsual(
  comparedMonths: readonly string[],
  threshold: number,
  base: ComparisonBase = 'usual',
): string[] {
  const first = comparedMonths[0];
  const last = comparedMonths[comparedMonths.length - 1];
  const range = first && last ? ` (${formatSalesMonth(first)} – ${formatSalesMonth(last)})` : '';
  const usual =
    base === 'lastYear' && first
      ? `«Рік тому» — скільки продали в ${formatSalesMonth(first)}: той самий місяць минулого року; неповний місяць порівнюємо з тією самою кількістю днів.`
      : `Медіана — середній за порядком місяць із ${comparedMonths.length} інших завантажених місяців${range}: один сплеск її не зсуває. Місяць без продажів рахуємо як 0, неповний перераховуємо на повний.`;
  return [
    usual,
    `Провисання — цього місяця продали на ${threshold} % і більше менше, ніж ${base === 'lastYear' ? 'рік тому' : 'медіана'}.`,
    `Понаднорма — цього місяця продали на ${threshold} % і більше більше, ніж ${base === 'lastYear' ? 'рік тому' : 'медіана'}.`,
    base === 'lastYear'
      ? 'Рідкісні — минулого року в цьому місяці не продавались: порівнювати нема з чим.'
      : 'Рідкісні — продавались менше ніж у половині цих місяців: їх не порівнюємо з порогом.',
    'Гривневі продажі не рахуємо: оборот лише в доларах.',
  ];
}

const partNames = (item: DeviationItem, sign: number) =>
  item.parts
    .filter((part) => Math.sign(part.difference) === sign)
    .slice(0, 2)
    .map((part) => part.name);

/** One sentence for the panel «Графік»: how far from usual and who made it (concept C). */
export function describeItem(item: DeviationItem): string {
  const what = (subject: DeviationSubject) => (subject === 'products' ? 'покупці' : 'товари');
  const value = formatDeviationValue(Math.abs(item.difference), item.measure);
  const percent =
    item.differencePercent === null ? '' : ` (${Math.abs(Math.round(item.differencePercent))} %)`;
  const versus = item.base === 'lastYear' ? 'ніж минулого року' : 'медіани';
  if (item.difference === 0) return `Продали стільки ж, скільки ${versus}.`;
  const sign = Math.sign(item.difference);
  const head =
    sign < 0
      ? `Продали на ${value} менше ${versus}${percent}.`
      : `Продали на ${value} більше ${versus}${percent}.`;
  const names = partNames(item, sign);
  if (names.length === 0) return head;
  return `${head} Найбільше ${sign < 0 ? 'просіли' : 'дали'} ${what(item.subject)}: ${names.join(', ')}.`;
}
