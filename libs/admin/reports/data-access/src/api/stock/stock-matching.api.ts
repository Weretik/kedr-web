import { apiCall, apiClient } from '@admin/shared/api-client';

import { codeLinksTag, stockApi, stockTag } from './stock-data.api';
import {
  mapCodesWithoutProduct,
  mapStockCodeLinks,
  mapStockDiscrepancies,
} from '../../mappers/stock/stock-checks.mapper';
import { toDiscrepanciesQuery, toStockPageQuery } from '../../mappers/stock/stock-query.mapper';

import type {
  CodeLinkInput,
  HideStockCodeInput,
  NotProductInput,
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
          apiClient.GET('/api/admin/reports/stock/discrepancies', {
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
          apiClient.GET('/api/admin/reports/stock/code-links', {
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
          apiClient.GET('/api/admin/reports/stock/codes-without-product', {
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
          apiClient.PUT('/api/admin/reports/stock/code-links', {
            body: { name: input.name, code: input.code, notProduct: null },
            signal,
          }),
          () => undefined,
        ),
      invalidatesTags: (_result, error) => (error ? [] : [codeLinksTag, stockTag]),
    }),
    /** «Не товар»: the name leaves «Продажі без пари»; a repeat sets the same state. */
    markNotProduct: build.mutation<void, NotProductInput>({
      queryFn: (input, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/reports/stock/code-links', {
            body: { name: input.name, code: null, notProduct: true },
            signal,
          }),
          () => undefined,
        ),
      invalidatesTags: (_result, error) => (error ? [] : [codeLinksTag, stockTag]),
    }),
    /** «Не потрібен»: the code leaves «Коди без товару»; a repeat sets the same state. */
    hideStockCode: build.mutation<void, HideStockCodeInput>({
      queryFn: (input, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/reports/stock/codes-without-product/{code}', {
            params: { path: { code: input.code } },
            body: { hidden: true },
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
  useHideStockCodeMutation,
  useLinkStockCodeMutation,
  useMarkNotProductMutation,
} = stockMatchingApi;
