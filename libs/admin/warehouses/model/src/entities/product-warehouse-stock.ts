/** How much of a product one warehouse holds. */
export interface WarehouseQuantity {
  warehouseId: string;
  warehouseName: string;
  quantity: number;
}

export interface ProductWarehouseStock {
  productId: number;
  /** Only the warehouses that hold the product, the largest quantity first. */
  warehouses: WarehouseQuantity[];
}

export interface ProductWarehouseStocks {
  /** When 1C last refreshed the quantities; null when it never did. */
  syncedAt: string | null;
  items: ProductWarehouseStock[];
}
