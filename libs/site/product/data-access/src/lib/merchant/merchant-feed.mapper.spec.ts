import { mapMerchantFeed } from './merchant-feed.mapper';

import type { ApiMerchantFeed } from '../contracts/product.dto';

const apiItem = {
  id: 101,
  title: ' Ручка Алта ',
  description: ' Опис ',
  modelSlug: 'alta',
  selection: { kolir: 'chorny', bad: 7 },
  groupId: 'alta',
  photo: 'https://images-kedr.cdn.express/101.jpg',
  price: 250,
  inStock: true,
  categoryPath: ['Фурнітура', ' Ручки '],
  brand: ' Apecs ',
};

const feed = (items: unknown[]) => ({ items }) as unknown as ApiMerchantFeed;

describe('mapMerchantFeed', () => {
  it('maps a feed item with trimmed texts and only text axis values', () => {
    expect(mapMerchantFeed(feed([apiItem]))).toEqual([
      {
        sku: '101',
        title: 'Ручка Алта',
        description: 'Опис',
        modelSlug: 'alta',
        selection: { kolir: 'chorny' },
        groupId: 'alta',
        photoUrl: 'https://images-kedr.cdn.express/101.jpg',
        price: 250,
        inStock: true,
        categoryPath: ['Фурнітура', 'Ручки'],
        brand: 'Apecs',
      },
    ]);
  });

  it('skips an item without a photo from the product CDN, a price, a name, or a safe address', () => {
    expect(
      mapMerchantFeed(
        feed([
          { ...apiItem, photo: 'https://evil.example/1.jpg' },
          { ...apiItem, price: 0 },
          { ...apiItem, title: ' ' },
          { ...apiItem, modelSlug: '../x' },
        ]),
      ),
    ).toEqual([]);
  });

  it('gives no brand or group when they are empty, and null for an answer that is not a feed', () => {
    const [item] = mapMerchantFeed(feed([{ ...apiItem, brand: null, groupId: null }])) ?? [];
    expect(item).toMatchObject({ brand: null, groupId: null });
    expect(mapMerchantFeed(undefined)).toBeNull();
    expect(mapMerchantFeed({} as ApiMerchantFeed)).toBeNull();
  });
});
