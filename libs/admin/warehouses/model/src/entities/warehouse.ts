/** A 1C warehouse. 1C owns the code and the name; staff write the description, and 1C never changes it. */
export interface Warehouse {
  id: string;
  name: string;
  description: string | null;
  /** How many products have stock here. */
  productCount: number;
}

export interface WarehouseList {
  /** When 1C last refreshed the list; null when it never did. */
  syncedAt: string | null;
  items: Warehouse[];
}

export interface WarehouseDescriptionChange {
  warehouseId: string;
  /** Null clears the description. */
  description: string | null;
}

export const warehouseDescriptionMaxLength = 500;
