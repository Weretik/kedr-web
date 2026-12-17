import { timesLabel } from '../season/season-labels';
import { formatPercent } from '../texts/report-format';

const oneDecimal = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });
const whole = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 0 });
const plural = new Intl.PluralRules('uk-UA');
const narrow = (text: string) => text.replace(/\s/g, '\u202f');

/** «12,8 міс», «> 10 років» past 120 months, «—» without sales. */
export function formatCover(months: number | null): string {
  if (months === null) return '—';
  if (months > 120) return '> 10 років';
  return `${oneDecimal.format(months)} міс`;
}

/** «1 312 шт», «−21 шт». */
export function formatPieces(value: number): string {
  const text = narrow(whole.format(Math.abs(value)));
  return `${value < 0 ? '−' : ''}${text} шт`;
}

/** «13,2 шт/міс». */
export function formatPerMonth(value: number): string {
  return `${narrow(oneDecimal.format(value))} шт/міс`;
}

const dayWords: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: 'день',
  few: 'дні',
  many: 'днів',
};

/** «23 дні», «5 днів». */
export function formatDays(days: number | null): string {
  if (days === null) return '—';
  const rounded = Math.round(days);
  return `${rounded} ${dayWords[plural.select(rounded)] ?? 'днів'}`;
}

/**
 * A change given as a fraction: «+8 %», «−12 %»; twice or more in words, «у 3,9 раза більше», not
 * «+290 %» (owner 2026-12-17, the same words as «Сезонність»).
 */
export function formatChange(change: number | null): string {
  if (change === null) return '—';
  if (change >= 1) return timesLabel(1 + change);
  return formatPercent(Math.round(change * 100));
}

/** A month against a usual one (1 = usual): «у 2,9 раза більше», «на 12 % більше», «на 30 % менше». */
export function formatSeasonIndex(index: number): string {
  const percent = Math.round((index - 1) * 100);
  if (percent === 0) return 'як звичайно';
  return percent > 0 ? timesLabel(index) : `на ${-percent} % менше`;
}

/** «7 груп», «1 група», «3 групи». */
export function formatGroups(count: number): string {
  const words: Partial<Record<Intl.LDMLPluralRule, string>> = {
    one: 'група',
    few: 'групи',
    many: 'груп',
  };
  return `${count} ${words[plural.select(count)] ?? 'груп'}`;
}
