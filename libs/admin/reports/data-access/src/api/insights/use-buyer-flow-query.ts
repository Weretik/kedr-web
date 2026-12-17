import { apiCall, apiClient } from '@admin/shared/api-client';

import { mapBuyerFlow, toBuyerFlowQuery } from '../../mappers/insights/buyer-flow.mapper';
import { linksTag, reportsApi, salesTag } from '../sales/reports.api';

import type { BuyerFlow, BuyerFlowFilter } from '@admin/reports/model';

/** «Нові й втрачені» (KedrStore reports/002 R-18). */
export const buyerFlowApi = reportsApi.injectEndpoints({
  endpoints: (build) => ({
    getSalesBuyerFlow: build.query<BuyerFlow, BuyerFlowFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/sales/buyer-flow', {
            params: { query: toBuyerFlowQuery(filter) },
            signal,
          }),
          mapBuyerFlow,
        ),
      providesTags: [salesTag, linksTag],
    }),
  }),
});

export const { useGetSalesBuyerFlowQuery } = buyerFlowApi;
