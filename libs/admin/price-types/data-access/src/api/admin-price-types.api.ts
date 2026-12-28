import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import {
  mapPriceType,
  mapPriceTypes,
  mapProductPrices,
  toSetCurrencyBody,
} from '../mappers/price-type.mapper';

import type { PriceType, PriceTypeCurrencyChange, ProductPrice } from '@admin/price-types/model';

const tag = 'PriceTypes' as const;

/** «Типи цін» and the prices of one product in every type; a new currency reloads both. */
export const adminPriceTypesApi = baseApi.enhanceEndpoints({ addTagTypes: [tag] }).injectEndpoints({
  endpoints: (build) => ({
    getPriceTypes: build.query<PriceType[], void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/price-types', { signal }), mapPriceTypes),
      providesTags: [tag],
    }),
    getProductPrices: build.query<ProductPrice[], number>({
      queryFn: (productId, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/products/{productId}/prices', {
            params: { path: { productId } },
            signal,
          }),
          mapProductPrices,
        ),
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

export const { useGetPriceTypesQuery, useGetProductPricesQuery, useSetPriceTypeCurrencyMutation } =
  adminPriceTypesApi;
