import 'server-only';
import { validSku } from '@site/cart/model';
import { getProductListPage } from '@site/catalog/data-access';
import { DEFAULT_LISTING_QUERY } from '@site/catalog/model';
import { getSiteModel } from '@site/product/data-access';

import type { Product } from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

async function load(locale: Locale, slug: string) {
  const first = await getSiteModel(locale, slug);
  return first.kind === 'moved' ? getSiteModel(locale, first.modelSlug) : first;
}
function unavailable(sku: string, problem: Product['problem']): Product {
  return { sku, problem, slug: '', name: sku, price: null, inStock: false };
}
export async function readCodes(locale: Locale, codes: string[]) {
  const cache = new Map<string, ReturnType<typeof load>>();
  const result: Record<string, Product> = {};
  async function resolve(sku: string): Promise<Product> {
    const page = await getProductListPage(locale, { searchTerm: sku }, DEFAULT_LISTING_QUERY);
    if (!page) return unavailable(sku, 'failed');
    const hit = page.exactMatch;
    if (!hit) return unavailable(sku, page.items.length ? 'ambiguous' : 'unknown');
    const request = cache.get(hit.slug) ?? load(locale, hit.slug);
    cache.set(hit.slug, request);
    const response = await request;
    if (response.kind !== 'ok')
      return unavailable(sku, response.kind === 'not-found' ? 'unknown' : 'failed');
    const matches = response.model.products.filter(
      (p) => p.sku === sku && Object.entries(hit.selection).every(([k, v]) => p.selection[k] === v),
    );
    if (matches.length !== 1) return unavailable(sku, 'ambiguous');
    const { name, inStock, price } = matches[0];
    return { sku, name, inStock, price, slug: response.model.slug };
  }
  for (let start = 0; start < codes.length; start += 3) {
    await Promise.all(
      codes.slice(start, start + 3).map(async (sku) => {
        try {
          result[sku] = await resolve(sku);
        } catch {
          result[sku] = unavailable(sku, 'failed');
        }
      }),
    );
  }
  return result;
}
export async function searchProducts(locale: Locale, term: string, page: number, variants = false) {
  if (variants) {
    const result = await load(locale, term);
    if (result.kind !== 'ok') return null;
    const { products, slug } = result.model;
    return {
      pages: 1,
      models: [],
      products: products
        .filter((p) => validSku(p.sku))
        .map(({ name, sku, inStock, price }) => ({ name, sku, inStock, price, slug })),
    };
  }
  if (validSku(term)) {
    const exact = (await readCodes(locale, [term]))[term];
    if (exact.problem === 'failed') return null;
    if (!exact.problem) return { pages: 1, models: [], products: [exact] };
  }
  const hits = await getProductListPage(
    locale,
    { searchTerm: term },
    { ...DEFAULT_LISTING_QUERY, page },
  );
  if (!hits) return null;
  return {
    pages: hits.totalPages,
    models: hits.items.map(({ name, slug }) => ({ name, slug })),
    products: [],
  };
}
