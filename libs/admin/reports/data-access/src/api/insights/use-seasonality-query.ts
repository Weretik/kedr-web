import { apiCall, apiClient } from '@admin/shared/api-client';

import { mapSeasonality, toSeasonalityQuery } from '../../mappers/insights/seasonality.mapper';
import { linksTag, reportsApi, salesTag } from '../sales/reports.api';

import type { Seasonality, SeasonalityFilter } from '@admin/reports/model';

/** «Сезонність» (backend R-20): every whole stored month, no period. */
export const seasonalityApi = reportsApi.injectEndpoints({
  endpoints: (build) => ({
    getSeasonality: build.query<Seasonality, SeasonalityFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/sales/seasonality', {
            params: { query: toSeasonalityQuery(filter) },
            signal,
          }),
          mapSeasonality,
        ),
      providesTags: [salesTag, linksTag],
    }),
  }),
});

export const { useGetSeasonalityQuery } = seasonalityApi;
