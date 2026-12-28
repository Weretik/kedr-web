/** How much of a line's product one warehouse holds. */
export interface LineWarehouse {
  id: string;
  name: string;
  quantity: number;
}

/** The stock of the products of an order set by warehouse. */
export interface OrderWarehouseStock {
  /** When 1C last refreshed the quantities; null while loading or when it never did. */
  syncedAt: string | null;
  failed: boolean;
  /** Product ID → only the warehouses that hold it, the largest quantity first. */
  byProduct: ReadonlyMap<string, readonly LineWarehouse[]>;
}
