'use server';

import { lookupCalculatorCatalog } from '@site/cart/data-access';
import { parseLookupInput } from '@site/cart/model';

import type { PasteLookups } from '@site/cart/model';

/**
 * Resolves codes (saved, shared or pasted) and pasted names against the public catalog. Null means the request was
 * invalid or broke as a whole; the calculator then marks those lines "not checked" and offers a retry.
 */
export async function lookupCalculatorProducts(input: unknown): Promise<PasteLookups | null> {
  const parsed = parseLookupInput(input);
  if (!parsed) return null;
  try {
    return await lookupCalculatorCatalog(parsed);
  } catch {
    return null;
  }
}
