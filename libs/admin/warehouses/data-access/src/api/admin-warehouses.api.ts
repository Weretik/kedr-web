import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import {
  mapProductWarehouseStocks,
  mapWarehouseList,
  toSetDescriptionBody,
} from '../mappers/warehouse.mapper';

import type {
  ProductWarehouseStocks,
  WarehouseDescriptionChange,
  WarehouseList,
} from '@admin/warehouses/model';

const tag = 'Warehouses' as const;

/** «Склади» and the stock of products by warehouse; a new description reloads the list. */
export const adminWarehousesApi = baseApi.enhanceEndpoints({ addTagTypes: [tag] }).injectEndpoints({
  endpoints: (build) => ({
    getWarehouses: build.query<WarehouseList, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/warehouses', { signal }), mapWarehouseList),
      providesTags: [tag],
    }),
    setWarehouseDescription: build.mutation<null, WarehouseDescriptionChange>({
      queryFn: ({ warehouseId, description }, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/warehouses/{warehouseId}/description', {
            params: { path: { warehouseId } },
            body: toSetDescriptionBody(description),
            signal,
          }),
          () => null,
        ),
      invalidatesTags: (_result, error) => (error ? [] : [tag]),
    }),
    /** Up to 200 products in one request (the backend limit). */
    getProductWarehouseStocks: build.query<ProductWarehouseStocks, readonly number[]>({
      queryFn: (productIds, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/warehouse-stocks', {
            params: { query: { productIds: [...productIds] } },
            signal,
          }),
          mapProductWarehouseStocks,
        ),
    }),
  }),
});

export const {
  useGetProductWarehouseStocksQuery,
  useGetWarehousesQuery,
  useSetWarehouseDescriptionMutation,
} = adminWarehousesApi;
