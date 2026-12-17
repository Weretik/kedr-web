import { uploadsFinishedSince } from '@admin/reports/model';
import { apiCall, formDataBody } from '@admin/shared/api-client';

import { stockClient } from './stock-client';
import {
  mapStockGroups,
  mapStockMonths,
  mapStockProduct,
  mapStockUpload,
  mapStockUploads,
} from '../../mappers/stock/stock-response.mapper';
import { reportsApi } from '../sales/reports.api';

import type { StockMonth, StockProduct, StockUpload } from '@admin/reports/model';

export const stockTag = 'StockReports' as const;
export const stockUploadsTag = 'StockUploads' as const;
export const codeLinksTag = 'StockCodeLinks' as const;

/**
 * «Рух товарів» (KedrStore spec reports/003): the stored months, the background upload (as the
 * sales upload, R-36), the groups and a product's block. A finished upload reads every stock report again.
 */
export const stockApi = reportsApi
  .enhanceEndpoints({ addTagTypes: [stockTag, stockUploadsTag, codeLinksTag] })
  .injectEndpoints({
    endpoints: (build) => ({
      getStockMonths: build.query<StockMonth[], void>({
        queryFn: (_arg, { signal }) =>
          apiCall(stockClient.GET('/api/admin/reports/stock/months', { signal }), mapStockMonths),
        providesTags: [stockTag],
      }),
      getStockGroups: build.query<string[], void>({
        queryFn: (_arg, { signal }) =>
          apiCall(stockClient.GET('/api/admin/reports/stock/groups', { signal }), mapStockGroups),
        providesTags: [stockTag],
      }),
      getStockUploads: build.query<StockUpload[], void>({
        queryFn: (_arg, { signal }) =>
          apiCall(stockClient.GET('/api/admin/reports/stock/uploads', { signal }), mapStockUploads),
        providesTags: [stockUploadsTag],
        async onQueryStarted(_arg, { dispatch, getCacheEntry, queryFulfilled }) {
          const before = getCacheEntry().data ?? [];
          const { data } = await queryFulfilled.catch(() => ({ data: undefined }));
          if (data && uploadsFinishedSince(before, data))
            dispatch(stockApi.util.invalidateTags([stockTag, codeLinksTag]));
        },
      }),
      /** A repeat queues the file again; its processing replaces the same months. */
      uploadStockFile: build.mutation<StockUpload, File>({
        queryFn: (file, { signal }) =>
          apiCall(
            stockClient.POST('/api/admin/reports/stock/uploads', {
              ...formDataBody({ file }),
              signal,
            }),
            mapStockUpload,
          ),
        invalidatesTags: (result) => (result ? [stockUploadsTag] : []),
      }),
      getStockProduct: build.query<StockProduct, { code: string; month?: string }>({
        queryFn: ({ code, month }, { signal }) =>
          apiCall(
            stockClient.GET('/api/admin/reports/stock/products/{code}', {
              params: { path: { code }, query: { month } },
              signal,
            }),
            mapStockProduct,
          ),
        providesTags: [stockTag],
      }),
    }),
  });

export const {
  useGetStockGroupsQuery,
  useGetStockMonthsQuery,
  useGetStockProductQuery,
  useGetStockUploadsQuery,
  useUploadStockFileMutation,
} = stockApi;
