import { fallbackProductDescription } from './fallback-description';

describe('fallbackProductDescription', () => {
  it('builds a Ukrainian text from the name, category and code', () => {
    expect(
      fallbackProductDescription({
        locale: 'uk',
        name: 'Ручка Алта',
        categoryName: 'Ручки',
        sku: '101',
      }),
    ).toBe('Ручка Алта. Ручки, код 101. Дверна фурнітура оптом і в роздріб від Class Kedr.');
  });

  it('builds a Russian text and leaves out an empty category', () => {
    expect(
      fallbackProductDescription({
        locale: 'ru',
        name: 'Ручка Алта',
        categoryName: ' ',
        sku: '101',
      }),
    ).toBe('Ручка Алта. Код 101. Дверная фурнитура оптом и в розницу от Class Kedr.');
  });
});
