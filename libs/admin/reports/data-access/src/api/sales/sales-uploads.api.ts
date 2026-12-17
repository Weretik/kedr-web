import { uploadsFinishedSince } from '@admin/reports/model';
import { apiCall, apiClient, formDataBody } from '@admin/shared/api-client';

import { linksTag, reportsApi, salesTag } from './reports.api';
import {
  salesUploadListSchema,
  salesUploadSchema,
} from '../../validators/sales/sales-upload.schemas';

import type { SalesUpload } from '@admin/reports/model';

const uploadsTag = 'SalesUploads' as const;

/**
 * KedrStore reports/001 R-13: the upload only queues the file; the background task stores the
 * months. When a waiting file is finished, the months and the reports built from them are read again.
 */
export const salesUploadsApi = reportsApi
  .enhanceEndpoints({ addTagTypes: [uploadsTag] })
  .injectEndpoints({
    endpoints: (build) => ({
      getSalesUploads: build.query<SalesUpload[], void>({
        queryFn: (_arg, { signal }) =>
          apiCall(apiClient.GET('/api/admin/reports/sales/uploads', { signal }), (value) =>
            salesUploadListSchema.parse(value),
          ),
        providesTags: [uploadsTag],
        async onQueryStarted(_arg, { dispatch, getCacheEntry, queryFulfilled }) {
          const before = getCacheEntry().data ?? [];
          const { data } = await queryFulfilled.catch(() => ({ data: undefined }));
          if (data && uploadsFinishedSince(before, data))
            dispatch(reportsApi.util.invalidateTags([salesTag, linksTag]));
        },
      }),
      /** A repeat queues the file again; its processing replaces the same months with the same lines. */
      uploadSalesFile: build.mutation<SalesUpload, File>({
        queryFn: (file, { signal }) =>
          apiCall(
            apiClient.POST('/api/admin/reports/sales/months', {
              ...formDataBody({ file }),
              signal,
            }),
            (value) => salesUploadSchema.parse(value),
          ),
        invalidatesTags: (result) => (result ? [uploadsTag] : []),
      }),
    }),
  });

export const { useGetSalesUploadsQuery, useUploadSalesFileMutation } = salesUploadsApi;
