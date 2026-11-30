import { mapPriceType, mapPriceTypes, toSetCurrencyBody } from './price-type.mapper';

describe('price type mappers', () => {
  it('keeps the server order of the price types with their currency', () => {
    expect(
      mapPriceTypes([
        { id: 1, name: '*ОПТ $', currency: 'USD' },
        { id: 2, name: 'ОПТ', currency: 'UAH' },
      ]),
    ).toEqual([
      { id: 1, name: '*ОПТ $', currency: 'USD' },
      { id: 2, name: 'ОПТ', currency: 'UAH' },
    ]);
  });

  it('refuses an unknown currency', () => {
    expect(() => mapPriceType({ id: 1, name: 'EUR', currency: 'EUR' })).toThrow();
  });

  it('sends only the currency', () => {
    expect(toSetCurrencyBody('USD')).toEqual({ currency: 'USD' });
  });
});
