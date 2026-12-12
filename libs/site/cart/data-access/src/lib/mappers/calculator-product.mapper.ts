import type { ApiProductListRow } from '../contracts/product-contracts';
import type { CalculatorProduct } from '@site/cart/model';

/** One public list row as calculator facts: a blank photo is dropped, a missing or zero price means "no price". */
export function mapCalculatorProduct(row: ApiProductListRow): CalculatorProduct {
  const imageUrl = row.photo.trim();
  const unitPrice = typeof row.price === 'number' && row.price > 0 ? row.price : null;
  return {
    code: row.id,
    title: row.name,
    slug: row.productSlug,
    ...(imageUrl ? { imageUrl } : {}),
    unitPrice,
    inStock: row.inStock,
  };
}
