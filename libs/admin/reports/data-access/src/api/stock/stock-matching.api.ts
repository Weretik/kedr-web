import { apiCall } from '@admin/shared/api-client';

import { stockClient } from './stock-client';
import { codeLinksTag, stockApi, stockTag } from './stock-data.api';
import { toDiscrepanciesQuery, toStockPageQuery } from '../../mappers/stock/stock-query.mapper';
import {
  mapCodesWithoutProduct,
  mapStockCodeLinks,
  mapStockDiscrepancies,
} from '../../mappers/stock/stock-response.mapper';

import type { CodeLinkBody } from '../../contracts/stock-paths.contract';
import type {
  CodeLinkInput,
  StockCodeLinks,
  StockCodesWithoutProduct,
  StockDiscrepancies,
  StockDiscrepanciesFilter,
  StockMatchingFilter,
} from '@admin/reports/model';

/** «Розбіжності» and «Зіставлення» (KedrStore spec reports/003 R-33, R-37). */
export const stockMatchingApi = stockApi.injectEndpoints({
  endpoints: (build) => ({
    getStockDiscrepancies: build.query<StockDiscrepancies, StockDiscrepanciesFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/discrepancies', {
            params: { query: toDiscrepanciesQuery(filter) },
            signal,
          }),
          mapStockDiscrepancies,
        ),
      providesTags: [stockTag],
    }),
    getStockCodeLinks: build.query<StockCodeLinks, StockMatchingFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/code-links', {
            params: { query: toStockPageQuery(filter) },
            signal,
          }),
          mapStockCodeLinks,
        ),
      providesTags: [codeLinksTag],
    }),
    getCodesWithoutProduct: build.query<StockCodesWithoutProduct, StockMatchingFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/codes-without-product', {
            params: { query: toStockPageQuery(filter) },
            signal,
          }),
          mapCodesWithoutProduct,
        ),
      providesTags: [stockTag],
    }),
    /** A repeat stores the same link; every report counts the name's sales on the code. */
    linkStockCode: build.mutation<void, CodeLinkInput>({
      queryFn: (input, { signal }) =>
        apiCall(
          stockClient.PUT('/api/admin/reports/stock/code-links', {
            body: { name: input.name, code: input.code } satisfies CodeLinkBody,
            signal,
          }),
          () => undefined,
        ),
      invalidatesTags: (_result, error) => (error ? [] : [codeLinksTag, stockTag]),
    }),
  }),
});

export const {
  useGetCodesWithoutProductQuery,
  useGetStockCodeLinksQuery,
  useGetStockDiscrepanciesQuery,
  useLinkStockCodeMutation,
} = stockMatchingApi;
