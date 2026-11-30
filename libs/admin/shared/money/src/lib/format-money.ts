import type { Currency } from './currency';

const formatters = new Map<Currency, Intl.NumberFormat>();

const formatterOf = (currency: Currency) => {
  let formatter = formatters.get(currency);
  if (!formatter) {
    // narrowSymbol shows «$» instead of «USD» in the Ukrainian locale.
    formatter = new Intl.NumberFormat('uk-UA', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    });
    formatters.set(currency, formatter);
  }
  return formatter;
};

/** «1 250,00 ₴», «12,50 $»: the one money format of the admin. */
export const formatMoney = (amount: number, currency: Currency): string =>
  formatterOf(currency).format(amount);

/** A discount or markup with its sign: «−50,00 ₴», «+0,40 $»; zero is «—». */
export function formatSignedMoney(amount: number, currency: Currency): string {
  if (!amount) return '—';
  return `${amount < 0 ? '−' : '+'}${formatMoney(Math.abs(amount), currency)}`;
}
