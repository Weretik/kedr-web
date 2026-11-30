/** Currency of a price type and of everything priced by it. The admin never converts or adds them. */
export type Currency = 'UAH' | 'USD';

/** All currencies in the order the admin shows them: hryvnia first. */
export const currencies = ['UAH', 'USD'] as const satisfies readonly Currency[];

const symbols: Record<Currency, string> = { UAH: '₴', USD: '$' };
const names: Record<Currency, string> = { UAH: 'Гривня', USD: 'Долар' };
const inLabels: Record<Currency, string> = { UAH: 'У гривнях', USD: 'У доларах' };

export const currencySymbol = (currency: Currency): string => symbols[currency];

export const currencyName = (currency: Currency): string => names[currency];

/** «У гривнях», «У доларах»: the label of a total in that currency. */
export const inCurrencyLabel = (currency: Currency): string => inLabels[currency];

export const isCurrency = (value: unknown): value is Currency =>
  typeof value === 'string' && (currencies as readonly string[]).includes(value);
