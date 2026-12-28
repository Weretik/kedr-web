import type { WarehouseQuantity } from '../entities/product-warehouse-stock';

const decimals = 3;
const formatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: decimals });

/** «1 240» or «0,5»: a stock quantity as the product list writes it. */
export const formatQuantity = (quantity: number): string => formatter.format(quantity);

/** The sum over the warehouses, without floating-point tails. */
export function totalQuantity(warehouses: readonly WarehouseQuantity[]): number {
  const total = warehouses.reduce((sum, { quantity }) => sum + quantity, 0);
  return Number(total.toFixed(decimals));
}
