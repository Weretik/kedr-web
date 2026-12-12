import { validSku } from './parse-list';
import { isCartQuantity } from '../cart/quantity';

export type Pair = { sku: string; quantity: number };
export function encodeDraft(rows: Pair[]) {
  return '#v1=' + rows.map((r) => r.sku + '.' + r.quantity).join(',');
}
export function decodeDraft(value: string): Pair[] | null {
  if (value.length > 2048 || !value.startsWith('#v1=')) return null;
  const seen = new Set<string>(),
    rows: Pair[] = [];
  for (const item of value.slice(4).split(',')) {
    const [sku, q] = item.split('.');
    const quantity = Number(q);
    if (!validSku(sku) || seen.has(sku) || !isCartQuantity(quantity) || rows.length >= 100)
      return null;
    seen.add(sku);
    rows.push({ sku, quantity });
  }
  return encodeDraft(rows) === value ? rows : null;
}
