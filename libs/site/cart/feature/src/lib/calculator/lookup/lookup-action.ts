'use server';
import { validSku } from '@site/cart/model';
import { isLocale } from '@site/core/i18n';
import { isValidProductSlug } from '@site/product/model';

import { readCodes, searchProducts } from './read-products';

import type { Locale } from '@site/core/i18n';

export async function lookupCodes(locale: Locale, codes: string[]) {
  if (
    !isLocale(locale) ||
    !Array.isArray(codes) ||
    !codes.length ||
    codes.length > 5 ||
    !codes.every(validSku) ||
    new Set(codes).size !== codes.length
  )
    return null;
  return readCodes(locale, codes);
}
export async function findProducts(locale: Locale, query: string, page: number, variants = false) {
  if (
    !isLocale(locale) ||
    typeof query !== 'string' ||
    !query.trim() ||
    query.length > (variants ? 256 : 100) ||
    !Number.isSafeInteger(page) ||
    page < 1 ||
    page > 2147483647 ||
    typeof variants !== 'boolean' ||
    (variants && !isValidProductSlug(query))
  )
    return null;
  return searchProducts(locale, query.trim(), page, variants);
}
