'use server';

import { searchCalculatorCatalog } from '@site/cart/data-access';
import { parseSearchInput } from '@site/cart/model';

import type { CalculatorSearchResult } from '@site/cart/data-access';

/** Search suggestions for the calculator; invalid input never reaches the catalog. */
export async function searchCalculatorProducts(input: unknown): Promise<CalculatorSearchResult> {
  const parsed = parseSearchInput(input);
  if (!parsed) return { kind: 'failed' };
  return searchCalculatorCatalog(parsed.locale, parsed.term);
}
