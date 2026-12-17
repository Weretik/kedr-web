import type { BuyerFlowGroup } from '../../entities/insights/buyer-flow';
import type { YearOverYearGroup } from '../../entities/insights/year-over-year';
import type { DeviationSubject } from '../../entities/sales/sales-deviations';

export const yearOverYearGroupLabels: Record<YearOverYearGroup, string> = {
  growth: 'Виросли',
  decline: 'Впали',
  new: 'Нові',
  all: 'Усі',
};

export const buyerFlowGroupLabels: Record<BuyerFlowGroup, string> = {
  new: 'Нові',
  returned: 'Повернулися',
  lost: 'Втрачені',
  regular: 'Постійні',
};

const plural = new Intl.PluralRules('uk-UA');
type Words = Partial<Record<Intl.LDMLPluralRule, string>>;

const counted = (count: number, words: Words) =>
  `${count} ${words[plural.select(count)] ?? words.many}`;

/** «1 товар», «3 товари», «214 товарів». */
export const formatProducts = (count: number) =>
  counted(count, { one: 'товар', few: 'товари', many: 'товарів' });

/** «21 покупець», «2 покупці», «38 покупців». */
export const formatBuyers = (count: number) =>
  counted(count, { one: 'покупець', few: 'покупці', many: 'покупців' });

export const formatSubjectCount = (count: number, subject: DeviationSubject) =>
  subject === 'buyers' ? formatBuyers(count) : formatProducts(count);

const wholeFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });

/**
 * «12 340 $»: whole dollars, thousands split by a narrow no-break space (R-24); with `signed`
 * «+96 210 $» / «−52 000 $».
 */
export function formatWholeDollars(value: number, signed = false): string {
  const rounded = Math.round(value);
  const digits = wholeFormat.format(Math.abs(rounded)).replace(/\s/g, '\u202f');
  const sign = !signed || rounded === 0 ? (rounded < 0 ? '−' : '') : rounded > 0 ? '+' : '−';
  return `${sign}${digits} $`;
}
