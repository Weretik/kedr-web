import { apiCall, apiClient, baseApi, formDataBody } from '@admin/shared/api-client';

import {
  mapLinkCandidates,
  mapNameLinksPage,
  mapSalesBuyers,
  mapSalesByMonth,
  mapSalesDeviations,
  mapSalesMonths,
  mapSalesUpload,
  toNameLinksQuery,
  toSalesByMonthQuery,
} from '../mappers/reports.mapper';

import type { LinkNameBody, MarkNotInAdminBody } from '../contracts/reports.contract';
import type {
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
  SalesUploadResult,
} from '@admin/reports/model';

const salesTag = 'SalesReports' as const;
const linksTag = 'SalesNameLinks' as const;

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
      /** A month uploaded again replaces its earlier file; the links found are kept. */
      uploadSalesMonth: build.mutation<SalesUploadResult, File>({
        queryFn: (file, { signal }) =>
          apiCall(
            apiClient.POST('/api/admin/reports/sales/months', {
              ...formDataBody({ file }),
              signal,
            }),
            mapSalesUpload,
          ),
        invalidatesTags: (result) => (result ? [salesTag, linksTag] : []),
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
              params: { query: { search: search.trim() || undefined, limit: 50 } },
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
  useGetSalesDeviationsQuery,
  useGetSalesMonthsQuery,
  useLinkNameMutation,
  useMarkNameNotInAdminMutation,
  useUploadSalesMonthMutation,
} = reportsApi;
