import { apiCall } from '@admin/shared/api-client';

import { stockClient } from './stock-client';
import { stockApi, stockTag } from './stock-data.api';
import {
  toPurchasesQuery,
  toSlowQuery,
  toStockAbcQuery,
  toStockListQuery,
} from '../../mappers/stock/stock-query.mapper';
import {
  mapStockAbc,
  mapStockForecast,
  mapStockPurchases,
  mapStockSlow,
  mapStockSummary,
  mapStockTurnover,
} from '../../mappers/stock/stock-response.mapper';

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

/** The «Склад» pages (KedrStore spec reports/003 R-28…R-32, R-35), each for the end of one month. */
export const stockAnalysisApi = stockApi.injectEndpoints({
  endpoints: (build) => ({
    getStockSummary: build.query<StockSummary, StockMonthFilter>({
      queryFn: ({ month }, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/summary', {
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
          stockClient.GET('/api/admin/reports/stock/slow', {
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
          stockClient.GET('/api/admin/reports/stock/purchases', {
            params: { query: toPurchasesQuery(filter) },
            signal,
          }),
          mapStockPurchases,
        ),
      providesTags: [stockTag],
    }),
    getStockForecast: build.query<StockForecast, StockForecastFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/forecast', {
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
          stockClient.GET('/api/admin/reports/stock/turnover', {
            params: { query: { month } },
            signal,
          }),
          mapStockTurnover,
        ),
      providesTags: [stockTag],
    }),
    getStockAbc: build.query<StockAbc, StockAbcFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          stockClient.GET('/api/admin/reports/stock/abc', {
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
