import { createSiteConfig } from '@site/core/config';
import { serializeJsonLd } from '@site/core/seo';

import { buildProductBreadcrumbJsonLd } from './product-breadcrumb-json-ld';
import { buildProductJsonLd } from './product-json-ld';
import { productSeoFixture as input } from '../../test/product-seo.fixture';

const config = createSiteConfig({ SITE_URL: 'https://shop.example' });

describe('product structured data', () => {
  it('exposes the visible real price and availability as an Offer', () => {
    expect(buildProductJsonLd(input, config)).toMatchObject({
      '@id': 'https://shop.example/uk/product/handle-7#product',
      sku: '7',
      offers: {
        price: 245.5,
        priceCurrency: 'UAH',
        availability: 'https://schema.org/InStock',
        url: 'https://shop.example/uk/product/handle-7',
      },
    });
  });

  it('names the store brand Class Kedr', () => {
    expect(buildProductJsonLd(input, config)).toMatchObject({
      brand: { '@type': 'Brand', name: 'Class Kedr' },
    });
  });

  it('keeps a known price while marking an unavailable product OutOfStock', () => {
    expect(buildProductJsonLd({ ...input, inStock: false }, config)).toMatchObject({
      offers: { price: 245.5, availability: 'https://schema.org/OutOfStock' },
    });
  });

  it('does not invent an Offer or product characteristics', () => {
    for (const price of [null, 0, -1, Number.NaN]) {
      const data = buildProductJsonLd({ ...input, price }, config);
      expect(data).toHaveProperty('image');
      for (const field of ['offers', 'aggregateRating', 'review'])
        expect(data).not.toHaveProperty(field);
    }
  });

  it('gives a product without a photo no Product markup, since Google requires an image', () => {
    expect(buildProductJsonLd({ ...input, images: [] }, config)).toBeNull();
  });

  it('adds the new condition, the seller, and the 14-day return policy to the offer', () => {
    expect(buildProductJsonLd(input, config)?.['offers']).toMatchObject({
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', '@id': 'https://shop.example/#organization' },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'UA',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        merchantReturnLink: 'https://shop.example/uk/returns-exchanges',
      },
    });
    expect(buildProductJsonLd({ ...input, locale: 'ru' }, config)?.['offers']).toMatchObject({
      hasMerchantReturnPolicy: { merchantReturnLink: 'https://shop.example/ru/returns-exchanges' },
    });
  });

  it('uses the text written for the site as the description', () => {
    expect(
      buildProductJsonLd({ ...input, description: 'Ручка з цинкового сплаву.' }, config),
    ).toMatchObject({ description: 'Ручка з цинкового сплаву.' });
  });

  it('describes a product without a written text by its name, category and code', () => {
    expect(buildProductJsonLd(input, config)?.['description']).toBe(
      `${input.name}. ${input.categoryName}, код ${input.sku}. Дверна фурнітура оптом і в роздріб від Class Kedr.`,
    );
  });

  it('uses the exact visible breadcrumb trail with absolute URLs', () => {
    expect(buildProductBreadcrumbJsonLd(input, config).itemListElement).toEqual(
      input.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `https://shop.example${crumb.path}`,
      })),
    );
  });

  it('keeps product names safe when passed to the existing renderer', () => {
    const payload = '</script><img src=x onerror=alert(1)>';
    const data = buildProductJsonLd({ ...input, name: payload }, config);
    expect(data).not.toBeNull();
    const encoded = serializeJsonLd(data as NonNullable<typeof data>);
    expect(encoded).not.toContain('<');
    expect(JSON.parse(encoded).name).toBe(payload);
  });
});
