import { productWarehouseStocksSchema, warehouseListSchema } from '../validators/warehouse.schemas';

import type {
  ProductWarehouseStocksDto,
  SetWarehouseDescriptionBody,
  WarehouseListDto,
} from '../contracts/warehouse.contract';
import type { ProductWarehouseStocks, WarehouseList } from '@admin/warehouses/model';

export const mapWarehouseList = (value: unknown): WarehouseList =>
  warehouseListSchema.parse(value) satisfies WarehouseListDto;

export const mapProductWarehouseStocks = (value: unknown): ProductWarehouseStocks =>
  productWarehouseStocksSchema.parse(value) satisfies ProductWarehouseStocksDto;

/** An empty text clears the description. */
export const toSetDescriptionBody = (description: string | null): SetWarehouseDescriptionBody => ({
  description: description?.trim() || null,
});
