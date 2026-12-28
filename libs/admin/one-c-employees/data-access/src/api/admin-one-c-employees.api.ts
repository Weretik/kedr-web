import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import { mapOneCEmployeeList } from '../mappers/one-c-employee.mapper';

import type { OneCEmployeeList } from '@admin/one-c-employees/model';

/** «Співробітники 1С»: a read-only copy of the 1C list. */
export const adminOneCEmployeesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOneCEmployees: build.query<OneCEmployeeList, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/one-c-employees', { signal }), mapOneCEmployeeList),
    }),
  }),
});

export const { useGetOneCEmployeesQuery } = adminOneCEmployeesApi;
