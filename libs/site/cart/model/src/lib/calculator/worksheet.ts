import { parseList } from './parse-list';
import { isCartQuantity } from '../cart/quantity';

import type { Pair } from './draft-codec';

export type Product = {
  sku: string;
  name: string;
  slug: string;
  price: number | null;
  inStock: boolean;
  problem?: 'unknown' | 'failed' | 'ambiguous';
};
export type Row = Product & Pair;
export function reason(p: Product) {
  if (p.problem) return p.problem;
  if (!p.inStock) return 'stock';
  if (!p.price || !Number.isFinite(p.price) || p.price <= 0) return 'price';
  return undefined;
}
export function totals(rows: Row[]) {
  return {
    units: rows.reduce((s, r) => s + r.quantity, 0),
    sum: rows.reduce((s, r) => s + (reason(r) ? 0 : r.quantity * Number(r.price)), 0),
    blocked: rows.some(reason),
  };
}
export function mergeRows(rows: Row[], added: Row[]) {
  const map = new Map(rows.map((r) => [r.sku, r]));
  for (const r of added) {
    const quantity = (map.get(r.sku)?.quantity ?? 0) + r.quantity;
    if (!isCartQuantity(quantity) || (!map.has(r.sku) && map.size >= 100)) return rows;
    map.set(r.sku, { ...r, quantity });
  }
  return Array.from(map.values());
}
export function reviewRows(text: string, rows: Row[], products: Record<string, Product>) {
  const source = parseList(text) ?? [];
  const counts = new Map(rows.map((r) => [r.sku, r.quantity]));
  for (const { sku, quantity } of source)
    if (sku && quantity) counts.set(sku, (counts.get(sku) ?? 0) + quantity);
  const occupied = new Set(rows.map((r) => r.sku));
  return source.map(({ index, raw, sku, quantity }) => {
    const p = sku ? products[sku] : undefined;
    const row = p && quantity ? { ...p, quantity } : undefined;
    const issue = !sku
      ? 'syntax'
      : !row
        ? 'failed'
        : (reason(row) ??
          (!isCartQuantity(counts.get(sku))
            ? 'overflow'
            : occupied.size >= 100 && !occupied.has(sku)
              ? 'limit'
              : undefined));
    if (!issue && sku) occupied.add(sku);
    return { index, raw, row, issue } as const;
  });
}
export type Review = ReturnType<typeof reviewRows>;
export function changed(before: Row[], after: Row[]) {
  return after.some(
    (r, i) => reason(r) || r.price !== before[i]?.price || r.sku !== before[i]?.sku,
  );
}
