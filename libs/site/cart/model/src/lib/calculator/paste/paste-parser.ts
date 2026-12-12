import { isNumberToken, letterCount, tokenizePasteLine } from './paste-tokens';
import { isCartQuantity } from '../../cart/quantity';
import { MAX_CALCULATOR_LINES } from '../lines/calculator-types';

export type PasteLine =
  | {
      kind: 'code';
      lineNumber: number;
      raw: string;
      code: number;
      quantity: number;
      quantityAssumed?: true;
      quantityIssue?: true;
    }
  | {
      kind: 'name';
      lineNumber: number;
      raw: string;
      query: string;
      quantity: number;
      quantityAssumed?: true;
      quantityIssue?: true;
    }
  | { kind: 'unreadable'; lineNumber: number; raw: string };

export interface PastedList {
  lines: PasteLine[];
  /** Non-empty lines after the first 100 that were not read. */
  truncated: number;
}

function quantityOf(token: string | undefined, decimal: boolean) {
  if (decimal) return { quantity: 0, quantityIssue: true as const };
  if (token === undefined) return { quantity: 1, quantityAssumed: true as const };
  const quantity = Number(token);
  return isCartQuantity(quantity) ? { quantity } : { quantity, quantityIssue: true as const };
}

function parseLine(raw: string, lineNumber: number): PasteLine {
  const { tokens, decimalQuantity } = tokenizePasteLine(raw);
  const [first] = tokens;
  if (first && isNumberToken(first) && Number(first) > 0 && Number.isSafeInteger(Number(first))) {
    const numbers = tokens.filter(isNumberToken);
    const last = numbers.length > 1 ? numbers[numbers.length - 1] : undefined;
    return {
      kind: 'code',
      lineNumber,
      raw,
      code: Number(first),
      ...quantityOf(last, decimalQuantity),
    };
  }
  const tail = tokens[tokens.length - 1];
  const hasQuantity = tokens.length > 1 && tail !== undefined && isNumberToken(tail);
  const query = (hasQuantity ? tokens.slice(0, -1) : tokens).join(' ');
  if (letterCount(query) < 3) return { kind: 'unreadable', lineNumber, raw };
  return {
    kind: 'name',
    lineNumber,
    raw,
    query,
    ...quantityOf(hasQuantity ? tail : undefined, false),
  };
}

/** Reads one product per non-empty line, at most 100 lines; line numbers count every pasted line. */
export function parsePastedList(text: string): PastedList {
  const lines: PasteLine[] = [];
  let truncated = 0;
  text.split(/\r?\n/).forEach((raw, index) => {
    if (!raw.trim()) return;
    if (lines.length >= MAX_CALCULATOR_LINES) truncated += 1;
    else lines.push(parseLine(raw.trim(), index + 1));
  });
  return { lines, truncated };
}
