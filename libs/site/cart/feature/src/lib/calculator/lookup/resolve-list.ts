import { lookupCodes } from './lookup-action';

import type { Product } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

export async function resolveList(
  locale: Locale,
  input: string[],
  progress: (value: string) => boolean,
) {
  const codes = Array.from(new Set(input));
  const products: Record<string, Product> = {};
  for (let i = 0; i < codes.length; i += 5) {
    const batch = codes.slice(i, i + 5);
    const response = await lookupCodes(locale, batch).catch(() => null);
    for (const sku of batch) {
      products[sku] = response?.[sku] ?? {
        sku,
        name: sku,
        slug: '',
        price: null,
        inStock: false,
        problem: 'failed',
      };
    }
    if (!progress(Math.min(i + 5, codes.length) + ' / ' + codes.length)) break;
  }
  return products;
}
