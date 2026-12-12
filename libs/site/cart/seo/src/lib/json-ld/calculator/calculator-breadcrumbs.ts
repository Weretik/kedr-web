import { siteConfig } from '@site/core/config';
import { buildCanonicalPath } from '@site/core/seo';

import { ORDER_CALCULATOR_PATH } from '../../metadata/calculator/calculator-metadata';

import type { SiteConfig } from '@site/core/config';
import type { Locale } from '@site/core/i18n';
import type { JsonLdData } from '@site/core/seo';

const BREADCRUMB_TEXT: Record<Locale, { home: string; calculator: string }> = {
  uk: { home: 'Головна', calculator: 'Калькулятор замовлення' },
  ru: { home: 'Главная', calculator: 'Калькулятор заказа' },
};

/** Visible home → calculator breadcrumbs; the root layout owns Organization data. */
export function buildOrderCalculatorBreadcrumbJsonLd(
  locale: Locale,
  config: SiteConfig = siteConfig,
): JsonLdData {
  const text = BREADCRUMB_TEXT[locale];
  const items = [
    { name: text.home, path: '/' },
    { name: text.calculator, path: ORDER_CALCULATOR_PATH },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${config.siteUrl}${buildCanonicalPath(locale, item.path)}`,
    })),
  };
}
