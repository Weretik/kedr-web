import { apiCall, apiClient } from '@admin/shared/api-client';

import { stockApi, stockTag } from './stock-data.api';
import {
  mapStockForecast,
  mapStockSummary,
  mapStockTurnover,
} from '../../mappers/stock/stock-analysis.mapper';
import {
  mapStockAbc,
  mapStockPurchases,
  mapStockSlow,
} from '../../mappers/stock/stock-lists.mapper';
import {
  toPurchasesQuery,
  toSlowQuery,
  toStockAbcQuery,
  toStockListQuery,
} from '../../mappers/stock/stock-query.mapper';

import type {
  StockAbc,
  StockAbcFilter,
  StockForecast,
  StockForecastFilter,
  StockMonthFilter,
  StockPurchases,
  StockPurchasesFilter,
  StockSlow,
  StockSlowFilter,
  StockSummary,
  StockTurnover,
} from '@admin/reports/model';

/** Every group on one page: the cover bars and the table show all of them (the backend allows 100 a page). */
const turnoverGroupsPage = 100;

/** The «Склад» pages (KedrStore spec reports/003 R-28…R-32, R-35), each for the end of one month. */
export const stockAnalysisApi = stockApi.injectEndpoints({
  endpoints: (build) => ({
    getStockSummary: build.query<StockSummary, StockMonthFilter>({
      queryFn: ({ month }, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/summary', {
            params: { query: { month } },
            signal,
          }),
          mapStockSummary,
        ),
      providesTags: [stockTag],
    }),
    getStockSlow: build.query<StockSlow, StockSlowFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/slow', {
            params: { query: toSlowQuery(filter) },
            signal,
          }),
          mapStockSlow,
        ),
      providesTags: [stockTag],
    }),
    getStockPurchases: build.query<StockPurchases, StockPurchasesFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/purchases', {
            params: { query: toPurchasesQuery(filter) },
            signal,
          }),
          mapStockPurchases(filter.kind),
        ),
      providesTags: [stockTag],
    }),
    getStockForecast: build.query<StockForecast, StockForecastFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/forecast', {
            params: { query: toStockListQuery(filter) },
            signal,
          }),
          mapStockForecast,
        ),
      providesTags: [stockTag],
    }),
    getStockTurnover: build.query<StockTurnover, StockMonthFilter>({
      queryFn: ({ month }, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/turnover', {
            params: { query: { month, page: 1, pageSize: turnoverGroupsPage } },
            signal,
          }),
          mapStockTurnover,
        ),
      providesTags: [stockTag],
    }),
    getStockAbc: build.query<StockAbc, StockAbcFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/stock/abc', {
            params: { query: toStockAbcQuery(filter) },
            signal,
          }),
          mapStockAbc,
        ),
      providesTags: [stockTag],
    }),
  }),
});

export const {
  useGetStockAbcQuery,
  useGetStockForecastQuery,
  useGetStockPurchasesQuery,
  useGetStockSlowQuery,
  useGetStockSummaryQuery,
  useGetStockTurnoverQuery,
} = stockAnalysisApi;
