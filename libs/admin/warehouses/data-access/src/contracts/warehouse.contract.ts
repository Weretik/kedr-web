import type { operations } from '@shared/api-contracts';

export type WarehouseListDto =
  operations['getAdminWarehouses']['responses'][200]['content']['application/json'];
export type SetWarehouseDescriptionBody =
  operations['setAdminWarehouseDescription']['requestBody']['content']['application/json'];
export type ProductWarehouseStocksDto =
  operations['getAdminProductWarehouseStocks']['responses'][200]['content']['application/json'];
