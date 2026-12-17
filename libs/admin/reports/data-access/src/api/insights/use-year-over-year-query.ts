import { apiCall, apiClient } from '@admin/shared/api-client';

import { mapYearOverYear, toYearOverYearQuery } from '../../mappers/insights/year-over-year.mapper';
import { linksTag, reportsApi, salesTag } from '../sales/reports.api';

import type { YearOverYear, YearOverYearFilter } from '@admin/reports/model';

/** «Огляд» · «Рік до року» (KedrStore reports/002 R-17). */
export const yearOverYearApi = reportsApi.injectEndpoints({
  endpoints: (build) => ({
    getSalesYearOverYear: build.query<YearOverYear, YearOverYearFilter>({
      queryFn: (filter, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/reports/sales/year-over-year', {
            params: { query: toYearOverYearQuery(filter) },
            signal,
          }),
          mapYearOverYear,
        ),
      providesTags: [salesTag, linksTag],
    }),
  }),
});

export const { useGetSalesYearOverYearQuery } = yearOverYearApi;
