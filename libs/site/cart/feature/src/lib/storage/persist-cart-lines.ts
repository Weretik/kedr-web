import type { CartLine } from '@site/cart/model';

type Outcome = { ok: true } | { ok: false; reason: string };
type LinesStorage = { write: (lines: CartLine[]) => Outcome; clear: () => Outcome };

/** Saves the basket (an empty one removes the record) and returns why it could not, if it could not. */
export function persistCartLines(storage: LinesStorage, lines: CartLine[]): string | null {
  const outcome = lines.length ? storage.write(lines) : storage.clear();
  return outcome.ok ? null : outcome.reason;
}
