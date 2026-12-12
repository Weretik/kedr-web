import { createSiteConfig } from '@site/core/config';

import { buildOrderCalculatorBreadcrumbJsonLd } from './calculator-breadcrumbs';

const config = createSiteConfig({ SITE_ENV: 'production', SITE_INDEXING: 'true' });

describe('order calculator breadcrumbs', () => {
  it('lists home and the calculator with absolute localized URLs', () => {
    expect(buildOrderCalculatorBreadcrumbJsonLd('ru', config)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Главная', item: `${config.siteUrl}/ru` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Калькулятор заказа',
          item: `${config.siteUrl}/ru/order-calculator`,
        },
      ],
    });
  });
});
