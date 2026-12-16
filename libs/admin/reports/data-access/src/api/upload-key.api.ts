import { apiCall, apiClient, baseApi } from '@admin/shared/api-client';

import { createdUploadKeySchema, uploadKeySchema } from '../validators/upload-key.schemas';

import type { CreatedUploadKey, UploadKeyState } from '@admin/reports/model';

const keyTag = 'ReportsUploadKey' as const;

/** The upload script's key (KedrStore spec reports/001 R-12). */
export const uploadKeyApi = baseApi.enhanceEndpoints({ addTagTypes: [keyTag] }).injectEndpoints({
  endpoints: (build) => ({
    getUploadKey: build.query<UploadKeyState, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.GET('/api/admin/reports/upload-key', { signal }), (value) =>
          uploadKeySchema.parse(value),
        ),
      providesTags: [keyTag],
    }),
    /** Each call makes another key and revokes the earlier one, so a repeat does no harm. */
    createUploadKey: build.mutation<CreatedUploadKey, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.POST('/api/admin/reports/upload-key', { signal }), (value) =>
          createdUploadKeySchema.parse(value),
        ),
      invalidatesTags: (result) => (result ? [keyTag] : []),
    }),
    revokeUploadKey: build.mutation<void, void>({
      queryFn: (_arg, { signal }) =>
        apiCall(apiClient.DELETE('/api/admin/reports/upload-key', { signal }), () => undefined),
      invalidatesTags: (_result, error) => (error ? [] : [keyTag]),
    }),
  }),
});

export const { useCreateUploadKeyMutation, useGetUploadKeyQuery, useRevokeUploadKeyMutation } =
  uploadKeyApi;
