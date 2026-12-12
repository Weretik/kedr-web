import 'server-only';

import { SiteApiUnavailableError, siteApiGet } from '@site/shared/api-client';
import { cacheLife, cacheTag } from 'next/cache';

import { CALCULATOR_CACHE_TAGS } from '../cache-tags';
import { mapCalculatorProduct } from '../mappers/calculator-product.mapper';

import type { ApiProductListRow } from '../contracts/product-contracts';
import type { CalculatorProduct } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

const PRODUCTS_PATH = '/api/catalog/{lang}/products';
/** The API's largest page; the exact code is looked for among substring matches sorted by code (BF-001). */
const CODE_PAGE_SIZE = 100;
const SEARCH_PAGE_SIZE = 20;
const NAME_PAGE_SIZE = 5;

type ProductQuery = {
  searchTerm: string;
  sort: 'IdAsc' | 'AvailabilityThenName';
  pageSize: number;
};

/** Reads one page of the public list; a failure throws, so the cache never stores it. */
async function readRows(locale: Locale, query: ProductQuery): Promise<ApiProductListRow[]> {
  const result = await siteApiGet(PRODUCTS_PATH, { path: { lang: locale }, query });
  if (result.kind !== 'ok') throw new SiteApiUnavailableError(PRODUCTS_PATH);
  return result.data.value ?? [];
}

/**
 * The public product with exactly this code, or null when it is not public. A full page without the code cannot
 * tell "missing" from "further down", so it throws instead of guessing.
 */
export async function findCalculatorProductByCode(
  locale: Locale,
  code: number,
): Promise<CalculatorProduct | null> {
  'use cache';
  cacheTag(CALCULATOR_CACHE_TAGS.all, CALCULATOR_CACHE_TAGS.products);

  const rows = await readRows(locale, {
    searchTerm: String(code),
    sort: 'IdAsc',
    pageSize: CODE_PAGE_SIZE,
  });
  const exact = rows.find((row) => row.id === code);
  if (!exact && rows.length >= CODE_PAGE_SIZE) throw new SiteApiUnavailableError(PRODUCTS_PATH);

  cacheLife('hours');
  return exact ? mapCalculatorProduct(exact) : null;
}

/** Suggestions for the search field: substring matches by code or name, the exact code first. */
export async function findCalculatorProductsByTerm(
  locale: Locale,
  term: string,
): Promise<CalculatorProduct[]> {
  'use cache';
  cacheTag(CALCULATOR_CACHE_TAGS.all, CALCULATOR_CACHE_TAGS.products);

  const rows = await readRows(locale, {
    searchTerm: term,
    sort: 'IdAsc',
    pageSize: SEARCH_PAGE_SIZE,
  });
  cacheLife('hours');

  const exactCode = /^\d+$/.test(term) ? Number(term) : null;
  const exact = rows.filter((row) => row.id === exactCode);
  const rest = rows.filter((row) => row.id !== exactCode);
  return [...exact, ...rest].map(mapCalculatorProduct);
}

/** Up to five products whose name matches a pasted name, available ones first. */
export async function findCalculatorProductsByName(
  locale: Locale,
  name: string,
): Promise<CalculatorProduct[]> {
  'use cache';
  cacheTag(CALCULATOR_CACHE_TAGS.all, CALCULATOR_CACHE_TAGS.products);

  const rows = await readRows(locale, {
    searchTerm: name,
    sort: 'AvailabilityThenName',
    pageSize: NAME_PAGE_SIZE,
  });
  cacheLife('hours');
  return rows.map(mapCalculatorProduct);
}
