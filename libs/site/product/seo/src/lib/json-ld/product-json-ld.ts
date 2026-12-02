import { COMPANY, siteConfig } from '@site/core/config';

import { buildOffer } from './offer-terms';
import { fallbackProductDescription } from '../metadata/fallback-description';
import { canonicalProductUrl } from '../urls/product-seo-urls';

import type { ProductSeoInput } from '../inputs/product-seo-input';
import type { SiteConfig } from '@site/core/config';

export function buildProductJsonLd(
  input: ProductSeoInput,
  config: SiteConfig = siteConfig,
): Record<string, unknown> {
  const url = canonicalProductUrl(input, config);
  const offer = buildOffer(input.locale, url, input.price, input.inStock, config);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: input.name,
    sku: input.sku,
    url,
    brand: { '@type': 'Brand', name: COMPANY.name },
    // The text written for the site (model «Вітрина сайту»), else a temporary one until it is written.
    description: input.description || fallbackProductDescription(input),
    ...(input.images.length ? { image: [...input.images] } : {}),
    ...(offer ? { offers: offer } : {}),
  };
}
