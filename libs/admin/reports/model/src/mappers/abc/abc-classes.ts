import type { AbcClass, AbcSubject } from '../../entities/insights/sales-abc';

/** The class cards of «ABC і великі покупці» (concept 2-abc). */
export const abcClassLabels: Record<AbcClass, string> = {
  A: 'Головні',
  B: 'Середні',
  C: 'Майже без продажів',
};

const plural = new Intl.PluralRules('uk-UA');
const words: Record<AbcSubject, Partial<Record<Intl.LDMLPluralRule, string>>> = {
  products: { one: 'товар', few: 'товари', many: 'товарів' },
  buyers: { one: 'покупець', few: 'покупці', many: 'покупців' },
};

/** «96 товарів», «3 покупці». */
export function formatRowCount(count: number, subject: AbcSubject): string {
  const word = words[subject][plural.select(count)] ?? words[subject].many;
  return `${count} ${word}`;
}

/** «Клас A: 96 товарів». */
export function abcTableTitle(chosen: AbcClass, count: number, subject: AbcSubject): string {
  return `Клас ${chosen}: ${formatRowCount(count, subject)}`;
}

/** «B → A» when the class changed against last year, otherwise nothing (less text). */
export function abcClassChange(current: AbcClass, lastYear: AbcClass | null): string | null {
  return lastYear && lastYear !== current ? `${lastYear} → ${current}` : null;
}

const shareFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });

/** «6,8 %»: a share of the turnover. */
export function formatShare(value: number): string {
  return `${shareFormat.format(value)} %`;
}
