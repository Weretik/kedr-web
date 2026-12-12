import { createSiteConfig } from '@site/core/config';

import { buildOrderCalculatorMetadata } from './calculator-metadata';

const production = createSiteConfig({ SITE_ENV: 'production', SITE_INDEXING: 'true' });
const preview = createSiteConfig({ SITE_ENV: 'preview', SITE_INDEXING: 'false' });

describe('order calculator metadata', () => {
  it.each([
    { locale: 'uk', title: 'Калькулятор замовлення дверної фурнітури', ogLocale: 'uk_UA' },
    { locale: 'ru', title: 'Калькулятор заказа дверной фурнитуры', ogLocale: 'ru_UA' },
  ] as const)('describes the $locale page as indexable with language links', (page) => {
    const metadata = buildOrderCalculatorMetadata(page.locale, production);

    expect(metadata.title).toBe(page.title);
    expect(metadata.description!.length).toBeLessThanOrEqual(160);
    expect(metadata.alternates).toEqual({
      canonical: `/${page.locale}/order-calculator`,
      languages: {
        'uk-UA': '/uk/order-calculator',
        'ru-UA': '/ru/order-calculator',
        'x-default': '/uk/order-calculator',
      },
    });
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
    expect(metadata.openGraph).toMatchObject({ type: 'website', locale: page.ogLocale });
  });

  it('stays out of the index outside production', () => {
    expect(buildOrderCalculatorMetadata('uk', preview).robots).toMatchObject({ index: false });
  });
});
