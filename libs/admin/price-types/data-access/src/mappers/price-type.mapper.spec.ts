import {
  mapPriceType,
  mapPriceTypes,
  mapProductPrices,
  toSetCurrencyBody,
} from './price-type.mapper';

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

  it('reads the prices of a product, each in its own currency', () => {
    const prices = [
      { priceTypeId: 1, priceTypeName: '*ОПТ $', amount: 7.2, currency: 'USD', isSitePrice: false },
      {
        priceTypeId: 11,
        priceTypeName: 'Розница',
        amount: 378,
        currency: 'UAH',
        isSitePrice: true,
      },
    ];
    expect(mapProductPrices(prices)).toEqual(prices);
    expect(() => mapProductPrices([{ ...prices[0], currency: 'EUR' }])).toThrow();
  });

  it('sends only the currency', () => {
    expect(toSetCurrencyBody('USD')).toEqual({ currency: 'USD' });
  });
});
