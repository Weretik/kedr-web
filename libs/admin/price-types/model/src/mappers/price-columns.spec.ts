import { priceColumns } from './price-columns';

import type { ProductPrice } from '../entities/product-price';

const price = (
  priceTypeId: number,
  currency: ProductPrice['currency'],
  isSitePrice = false,
): ProductPrice => ({
  priceTypeId,
  priceTypeName: `Тип ${priceTypeId}`,
  amount: 10,
  currency,
  isSitePrice,
});

describe('priceColumns', () => {
  it('splits prices by currency and puts the site price first', () => {
    const columns = priceColumns([price(1, 'USD'), price(2, 'UAH'), price(11, 'UAH', true)]);

    expect(columns.map(({ currency }) => currency)).toEqual(['UAH', 'USD']);
    expect(columns[0].prices.map(({ priceTypeId }) => priceTypeId)).toEqual([11, 2]);
  });

  it('leaves out a currency without prices', () => {
    expect(priceColumns([price(1, 'USD')]).map(({ currency }) => currency)).toEqual(['USD']);
    expect(priceColumns([])).toEqual([]);
  });
});
