import { apiCall, apiClient } from '@admin/shared/api-client';

import { mapSalesAbc, toSalesAbcQuery } from '../../mappers/insights/sales-abc.mapper';
import { linksTag, reportsApi, salesTag } from '../sales/reports.api';

import type { SalesAbc, SalesAbcFilter } from '@admin/reports/model';

/** «ABC і великі покупці» (backend R-19): classes, the Pareto curve and the page of one class. */
export const salesAbcApi = reportsApi.injectEndpoints({
  endpoints: (build) => ({
    getSalesAbc: build.query<SalesAbc, SalesAbcFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/sales/abc', {
            params: { query: toSalesAbcQuery(filter) },
            signal,
          }),
          mapSalesAbc,
        ),
      providesTags: [salesTag, linksTag],
    }),
  }),
});

export const { useGetSalesAbcQuery } = salesAbcApi;
