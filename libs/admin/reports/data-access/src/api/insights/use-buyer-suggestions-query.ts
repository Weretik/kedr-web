import { apiCall, apiClient } from '@admin/shared/api-client';

import { mapBuyerSuggestions } from '../../mappers/insights/buyer-suggestions.mapper';
import { linksTag, reportsApi, salesTag } from '../sales/reports.api';

import type { BuyerSuggestions } from '@admin/reports/model';

/** «Що запропонувати» (backend R-21): the buyer key from the buyers list. */
export const buyerSuggestionsApi = reportsApi.injectEndpoints({
  endpoints: (build) => ({
    getBuyerSuggestions: build.query<BuyerSuggestions, string>({
      queryFn: (buyer, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/sales/buyer-suggestions', {
            params: { query: { buyer } },
            signal,
          }),
          mapBuyerSuggestions,
        ),
      providesTags: [salesTag, linksTag],
    }),
  }),
});

export const { useGetBuyerSuggestionsQuery } = buyerSuggestionsApi;
