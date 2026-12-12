import { mapCalculatorProduct } from './calculator-product.mapper';

describe('calculator product mapping', () => {
  it('maps a public list row to calculator product facts', () => {
    expect(
      mapCalculatorProduct({
        id: 10234,
        name: 'Ручка',
        productSlug: 'ruchka',
        photo: 'https://cdn/p.jpg',
        categoryId: 1,
        inStock: true,
        isSale: false,
        isNew: false,
        price: 489,
      }),
    ).toEqual({
      code: 10234,
      title: 'Ручка',
      slug: 'ruchka',
      imageUrl: 'https://cdn/p.jpg',
      unitPrice: 489,
      inStock: true,
    });
  });

  it('drops an empty photo and a missing or zero price', () => {
    const row = {
      id: 1,
      name: 'A',
      productSlug: 'a',
      photo: ' ',
      categoryId: null,
      inStock: false,
      isSale: false,
      isNew: false,
    };
    expect(mapCalculatorProduct({ ...row, price: null })).toEqual({
      code: 1,
      title: 'A',
      slug: 'a',
      unitPrice: null,
      inStock: false,
    });
    expect(mapCalculatorProduct({ ...row, price: 0 }).unitPrice).toBeNull();
  });
});
