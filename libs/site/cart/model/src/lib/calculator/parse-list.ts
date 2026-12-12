import { isCartQuantity } from '../cart/quantity';

export function validSku(value: unknown): value is string {
  return typeof value === 'string' && /^[1-9]\d{0,9}$/.test(value) && Number(value) <= 2147483647;
}
export type SourceRow = { index: number; raw: string; sku?: string; quantity?: number };
export function parseList(text: string): SourceRow[] | null {
  if (new TextEncoder().encode(text).length > 16384) return null;
  const result: SourceRow[] = [];
  for (const [i, line] of text.split(/\r\n?|\n/).entries()) {
    const raw = line.trim();
    if (!raw) continue;
    if (result.length === 100) return null;
    const match = /^(\d+)(?:\s+-\s+|\s*[xх×*:;]\s*|\s+)(\d+)\s*(?:шт\.?)?$/iu.exec(raw);
    const sku = String(Number(match?.[1])),
      quantity = Number(match?.[2]);
    result.push({
      index: i + 1,
      raw,
      ...(validSku(sku) && isCartQuantity(quantity) ? { sku, quantity } : {}),
    });
  }
  return result;
}
