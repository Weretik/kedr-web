import 'server-only';

import {
  findCalculatorProductByCode,
  findCalculatorProductsByName,
  findCalculatorProductsByTerm,
} from './calculator-products';

import type {
  CalculatorLookup,
  CalculatorNameLookup,
  CalculatorProduct,
  PasteLookups,
} from '@site/cart/model';
import type { Locale } from '@site/core/i18n';

/** The API has no batch read (BF-002): at most four reads run at a time, each cached per code or name. */
const MAX_PARALLEL_READS = 4;

export type CalculatorSearchResult =
  { kind: 'ok'; products: CalculatorProduct[] } | { kind: 'failed' };

const logFailure = (error: unknown) =>
  console.error('Calculator catalog read failed', {
    name: error instanceof Error ? error.name : typeof error,
    message: error instanceof Error ? error.message : String(error),
  });

async function runLimited<T, R>(items: readonly T[], read: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await read(items[index]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(MAX_PARALLEL_READS, items.length) }, worker));
  return results;
}

async function lookupCode(locale: Locale, code: number): Promise<CalculatorLookup> {
  try {
    const product = await findCalculatorProductByCode(locale, code);
    return product ? { state: 'found', product } : { state: 'missing' };
  } catch (error) {
    logFailure(error);
    return { state: 'failed' };
  }
}

async function lookupName(locale: Locale, name: string): Promise<CalculatorNameLookup> {
  try {
    return { state: 'found', products: await findCalculatorProductsByName(locale, name) };
  } catch (error) {
    logFailure(error);
    return { state: 'failed' };
  }
}

type LookupTask = { kind: 'code'; code: number } | { kind: 'name'; name: string };

/** Codes and pasted names resolved against the public catalog; one failed read never fails the rest. */
export async function lookupCalculatorCatalog(input: {
  locale: Locale;
  codes: readonly number[];
  names: readonly string[];
}): Promise<PasteLookups> {
  const tasks: LookupTask[] = [
    ...input.codes.map((code) => ({ kind: 'code' as const, code })),
    ...input.names.map((name) => ({ kind: 'name' as const, name })),
  ];
  const lookups: PasteLookups = { codes: {}, names: {} };

  await runLimited(tasks, async (task) => {
    if (task.kind === 'code') lookups.codes[task.code] = await lookupCode(input.locale, task.code);
    else lookups.names[task.name] = await lookupName(input.locale, task.name);
  });
  return lookups;
}

/** Search suggestions; a failure answers `failed` so the field can say so without breaking the page. */
export async function searchCalculatorCatalog(
  locale: Locale,
  term: string,
): Promise<CalculatorSearchResult> {
  try {
    return { kind: 'ok', products: await findCalculatorProductsByTerm(locale, term) };
  } catch (error) {
    logFailure(error);
    return { kind: 'failed' };
  }
}
