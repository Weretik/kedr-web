const NUMBERING = /^\d{1,3}[.)]\s+/;
const NOISE_WORDS = /(?<!\p{L})(артикул|арт|код|штуки|штук|шт|pcs)\.?(?!\p{L})/giu;
const TIMES = /(^|[\s\d])[xх×*](?=\s*\d)/giu;
const SEPARATORS = /[;,\t=—–]|(?<=\d)\s*-\s*(?=\d)|\s-\s/g;
const DECIMAL_QUANTITY = /^\d+\s+\d+[.,]\d+(\s|$)/;
const NUMBER = /^\d+$/;

export interface PasteTokens {
  /** Words and numbers in order, after list numbering, noise words and separators are removed. */
  tokens: string[];
  /** A fractional quantity such as `12345 2,5`. */
  decimalQuantity: boolean;
}

/** Cleans one pasted line into tokens; see the paste grammar in the order calculator data model. */
export function tokenizePasteLine(raw: string): PasteTokens {
  const withoutNoise = raw.trim().replace(NUMBERING, '').replace(NOISE_WORDS, ' ').trim();
  const decimalQuantity = DECIMAL_QUANTITY.test(withoutNoise.replace(/\s+/g, ' '));
  const cleaned = withoutNoise.replace(TIMES, '$1 ').replace(SEPARATORS, ' ');
  return { tokens: cleaned.split(/\s+/).filter(Boolean), decimalQuantity };
}

export const isNumberToken = (token: string): boolean => NUMBER.test(token);

export const letterCount = (text: string): number => (text.match(/\p{L}/gu) ?? []).length;
