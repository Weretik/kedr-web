import { isCalculatorCode } from '../lines/calculator-reducer';
import { MAX_CALCULATOR_LINES } from '../lines/calculator-types';

type SiteLocale = 'uk' | 'ru';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;
const isSiteLocale = (value: unknown): value is SiteLocale => value === 'uk' || value === 'ru';
const MIN_TERM = 2;
const MAX_TERM = 100;
const MIN_NAME = 3;

/** Input of the product search Server Function. */
export function parseSearchInput(input: unknown): { locale: SiteLocale; term: string } | null {
  if (!isRecord(input) || !isSiteLocale(input.locale) || typeof input.term !== 'string')
    return null;
  const term = input.term.trim();
  return term.length >= MIN_TERM && term.length <= MAX_TERM ? { locale: input.locale, term } : null;
}

export interface CalculatorLookupInput {
  locale: SiteLocale;
  codes: number[];
  names: string[];
}

/** Input of the code and name lookup Server Function: up to 100 distinct codes and names. */
export function parseLookupInput(input: unknown): CalculatorLookupInput | null {
  if (!isRecord(input) || !isSiteLocale(input.locale)) return null;
  if (!Array.isArray(input.codes) || !Array.isArray(input.names)) return null;
  const codes = [...new Set(input.codes)];
  const names = [...new Set(input.names)];
  if (codes.length + names.length > MAX_CALCULATOR_LINES) return null;
  if (!codes.every(isCalculatorCode)) return null;
  const validName = (name: unknown): name is string =>
    typeof name === 'string' && name.trim().length >= MIN_NAME && name.length <= MAX_TERM;
  if (!names.every(validName)) return null;
  return { locale: input.locale, codes, names };
}
