import { createSiteConfig } from '@site/core/config';
import { modelGroupCode } from '@site/product/model';

import { buildMerchantFeedXml, merchantItemLink } from './merchant-feed-xml';

import type { MerchantFeedItem } from '@site/product/model';

const config = createSiteConfig({ SITE_URL: 'https://shop.example' });

const item = (overrides: Partial<MerchantFeedItem> = {}): MerchantFeedItem => ({
  sku: '101',
  title: 'Ручка Алта чорна',
  description: 'Опис для пошуку',
  modelSlug: 'alta',
  selection: { kolir: 'chorny' },
  groupId: 'alta',
  photoUrl: 'https://images-kedr.cdn.express/101.jpg',
  price: 250,
  inStock: true,
  categoryPath: ['Фурнітура', 'Ручки'],
  brand: 'Apecs',
  ...overrides,
});

describe('Google Merchant feed XML', () => {
  it('writes every Google field of a product with a model text, brand and variant address', () => {
    const xml = buildMerchantFeedXml([item()], config);

    expect(xml).toContain('<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">');
    expect(xml).toContain(
      '<item><g:id>101</g:id><g:title>Ручка Алта чорна</g:title><g:description>Опис для пошуку</g:description>' +
        '<g:link>https://shop.example/uk/product/alta?kolir=chorny</g:link>' +
        '<g:image_link>https://images-kedr.cdn.express/101.jpg</g:image_link>' +
        '<g:availability>in_stock</g:availability><g:price>250.00 UAH</g:price><g:condition>new</g:condition>' +
        '<g:brand>Apecs</g:brand><g:identifier_exists>no</g:identifier_exists>' +
        '<g:item_group_id>alta</g:item_group_id><g:product_type>Фурнітура &gt; Ручки</g:product_type></item>',
    );
  });

  it('describes a product without a model text by its name, category and code, and leaves out empty fields', () => {
    const xml = buildMerchantFeedXml(
      [item({ description: '', brand: null, groupId: null, inStock: false, selection: {} })],
      config,
    );

    expect(xml).toContain(
      '<g:description>Ручка Алта чорна. Ручки, код 101. Дверна фурнітура оптом і в роздріб від Class Kedr.</g:description>',
    );
    expect(xml).toContain('<g:availability>out_of_stock</g:availability>');
    expect(xml).not.toContain('<g:brand>');
    expect(xml).not.toContain('<g:item_group_id>');
    expect(merchantItemLink(item({ selection: {} }), config)).toBe(
      'https://shop.example/uk/product/alta',
    );
  });

  it('escapes markup and keeps the title within 150 characters', () => {
    const xml = buildMerchantFeedXml(
      [item({ title: `Ручка <"A&B"> ${'x'.repeat(200)}`, description: 'Рядок 1\n\nРядок 2' })],
      config,
    );

    expect(xml).toContain('<g:title>Ручка &lt;&quot;A&amp;B&quot;&gt; ');
    expect(xml).toMatch(/<g:title>[^<]{1,170}<\/g:title>/);
    expect(xml).toContain('<g:description>Рядок 1 Рядок 2</g:description>');
    expect(buildMerchantFeedXml([item({ brand: 'Ap\u0001ecs' })], config)).toContain(
      '<g:brand>Apecs</g:brand>',
    );
  });

  it('keeps the group id within 50 characters', () => {
    const slug = 'standartna-vidpovidna-planka-k-mekh-mu-wc-z-vidbiinykom';
    const xml = buildMerchantFeedXml([item({ modelSlug: slug, groupId: slug })], config);
    const [, groupId = ''] = /<g:item_group_id>(.*?)<\/g:item_group_id>/.exec(xml) ?? [];
    expect(groupId).toBe(modelGroupCode(slug));
    expect(groupId.length).toBeLessThanOrEqual(50);
  });
});
