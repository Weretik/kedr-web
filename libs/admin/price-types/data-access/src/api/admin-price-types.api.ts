import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import { mapPriceType, mapPriceTypes, toSetCurrencyBody } from '../mappers/price-type.mapper';

import type { PriceType, PriceTypeCurrencyChange } from '@admin/price-types/model';

const tag = 'PriceTypes' as const;

/** «Типи цін»: the list and the currency change; a change reloads the list. */
export const adminPriceTypesApi = baseApi.enhanceEndpoints({ addTagTypes: [tag] }).injectEndpoints({
  endpoints: (build) => ({
    getPriceTypes: build.query<PriceType[], void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/price-types', { signal }), mapPriceTypes),
      providesTags: [tag],
    }),
    setPriceTypeCurrency: build.mutation<PriceType, PriceTypeCurrencyChange>({
      queryFn: ({ priceTypeId, currency }, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/price-types/{priceTypeId}/currency', {
            params: { path: { priceTypeId } },
            body: toSetCurrencyBody(currency),
            signal,
          }),
          mapPriceType,
        ),
      invalidatesTags: (result) => (result ? [tag] : []),
    }),
  }),
});

export const { useGetPriceTypesQuery, useSetPriceTypeCurrencyMutation } = adminPriceTypesApi;
