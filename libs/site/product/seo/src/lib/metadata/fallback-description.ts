import { COMPANY } from '@site/core/config';

import type { Locale } from '@site/core/i18n';

export type FallbackDescriptionInput = {
  locale: Locale;
  name: string;
  categoryName: string;
  sku: string;
};

/**
 * A temporary product description from the name, category and code, for products whose model text is not written
 * yet (owner 2026-12-02): Google asks for a description in the product markup and in the Merchant feed.
 */
export function fallbackProductDescription({
  locale,
  name,
  categoryName,
  sku,
}: FallbackDescriptionInput): string {
  const category = categoryName.trim();
  const code = category ? `${category}, код ${sku}` : `Код ${sku}`;
  return locale === 'uk'
    ? `${name}. ${code}. Дверна фурнітура оптом і в роздріб від ${COMPANY.name}.`
    : `${name}. ${code}. Дверная фурнитура оптом и в розницу от ${COMPANY.name}.`;
}
