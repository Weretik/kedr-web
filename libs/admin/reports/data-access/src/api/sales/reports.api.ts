import { salesBuyersLimit } from '@admin/reports/model';
import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import {
  mapDeviationItem,
  mapLinkCandidates,
  mapNameLinksPage,
  mapSalesBuyers,
  mapSalesByMonth,
  mapSalesDeviations,
  mapSalesMonths,
  mapSalesOverview,
  toNameLinksQuery,
  toSalesByMonthQuery,
} from '../../mappers/sales/reports.mapper';

import type { LinkNameBody, MarkNotInAdminBody } from '../../contracts/reports.contract';
import type {
  DeviationItem,
  DeviationItemFilter,
  DeviationsFilter,
  LinkCandidate,
  LinkNameInput,
  MarkNotInAdminInput,
  NameLinkKind,
  NameLinksFilter,
  NameLinksPage,
  SalesBuyer,
  SalesByMonth,
  SalesByMonthFilter,
  SalesDeviations,
  SalesMonth,
  SalesOverview,
  OverviewFilter,
} from '@admin/reports/model';

export const salesTag = 'SalesReports' as const;
export const linksTag = 'SalesNameLinks' as const;

/** Sales analysis from the 1C report «Покупатель - Товар» (KedrStore spec reports/001). */
export const reportsApi = baseApi
  .enhanceEndpoints({ addTagTypes: [salesTag, linksTag] })
  .injectEndpoints({
    endpoints: (build) => ({
      getSalesMonths: build.query<SalesMonth[], void>({
        queryFn: (_arg, { signal }) =>
          apiCall(apiClient.GET('/api/admin/reports/sales/months', { signal }), mapSalesMonths),
        providesTags: [salesTag],
      }),
      getSalesByMonth: build.query<SalesByMonth, SalesByMonthFilter>({
        queryFn: (filter, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/by-month', {
              params: { query: toSalesByMonthQuery(filter) },
              signal,
            }),
            mapSalesByMonth,
          ),
        providesTags: [salesTag, linksTag],
      }),
      getSalesBuyers: build.query<SalesBuyer[], string>({
        queryFn: (search, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/buyers', {
              params: { query: { search: search.trim() || undefined, limit: salesBuyersLimit } },
              signal,
            }),
            mapSalesBuyers,
          ),
        providesTags: [salesTag],
      }),
      getSalesDeviations: build.query<SalesDeviations, DeviationsFilter>({
        queryFn: (filter, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/deviations', {
              params: { query: filter },
              signal,
            }),
            mapSalesDeviations,
          ),
        providesTags: [salesTag, linksTag],
      }),
      getSalesDeviationItem: build.query<DeviationItem, DeviationItemFilter>({
        queryFn: (filter, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/deviations/item', {
              params: { query: filter },
              signal,
            }),
            mapDeviationItem,
          ),
        providesTags: [salesTag],
      }),
      getSalesOverview: build.query<SalesOverview, OverviewFilter>({
        queryFn: (filter, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/overview', {
              params: { query: filter },
              signal,
            }),
            mapSalesOverview,
          ),
        providesTags: [salesTag, linksTag],
      }),
      getNameLinks: build.query<NameLinksPage, NameLinksFilter>({
        queryFn: (filter, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/name-links', {
              params: { query: toNameLinksQuery(filter) },
              signal,
            }),
            mapNameLinksPage,
          ),
        providesTags: [linksTag],
      }),
      getLinkCandidates: build.query<LinkCandidate[], { kind: NameLinkKind; search: string }>({
        queryFn: ({ kind, search }, { signal }) =>
          apiCall(
            apiClient.GET('/api/admin/reports/sales/name-links/candidates', {
              params: { query: { kind, search: search.trim() || undefined, limit: 20 } },
              signal,
            }),
            mapLinkCandidates,
          ),
      }),
      /** Remembered for good: later uploads keep the link. */
      linkName: build.mutation<void, LinkNameInput>({
        queryFn: (input, { signal }) =>
          apiCall(
            apiClient.PUT('/api/admin/reports/sales/name-links', {
              body: {
                kind: input.kind,
                name: input.name,
                targetCode: input.targetCode,
              } satisfies LinkNameBody,
              signal,
            }),
            () => undefined,
          ),
        invalidatesTags: (_result, error) => (error ? [] : [linksTag]),
      }),
      /** R-10: the buyer counts as decided until 1C sends the client; a later upload links it. */
      markNameNotInAdmin: build.mutation<void, MarkNotInAdminInput>({
        queryFn: (input, { signal }) =>
          apiCall(
            apiClient.PUT('/api/admin/reports/sales/name-links/not-in-admin', {
              body: { name: input.name } satisfies MarkNotInAdminBody,
              signal,
            }),
            () => undefined,
          ),
        invalidatesTags: (_result, error) => (error ? [] : [linksTag]),
      }),
    }),
  });

export const {
  useGetLinkCandidatesQuery,
  useGetNameLinksQuery,
  useGetSalesBuyersQuery,
  useGetSalesByMonthQuery,
  useGetSalesDeviationItemQuery,
  useGetSalesDeviationsQuery,
  useGetSalesMonthsQuery,
  useGetSalesOverviewQuery,
  useLinkNameMutation,
  useMarkNameNotInAdminMutation,
} = reportsApi;
