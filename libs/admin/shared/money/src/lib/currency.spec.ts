import { currencies, currencyName, currencySymbol, inCurrencyLabel, isCurrency } from './currency';

describe('currency', () => {
  it('lists hryvnia first, then dollar', () => {
    expect(currencies).toEqual(['UAH', 'USD']);
  });

  it('gives the sign and the Ukrainian name of each currency', () => {
    expect(currencySymbol('UAH')).toBe('₴');
    expect(currencySymbol('USD')).toBe('$');
    expect(currencyName('UAH')).toBe('Гривня');
    expect(currencyName('USD')).toBe('Долар');
  });

  it('names amounts of a currency for totals', () => {
    expect(inCurrencyLabel('UAH')).toBe('У гривнях');
    expect(inCurrencyLabel('USD')).toBe('У доларах');
  });

  it('accepts only the known codes', () => {
    expect(isCurrency('USD')).toBe(true);
    expect(isCurrency('EUR')).toBe(false);
    expect(isCurrency(null)).toBe(false);
  });
});
