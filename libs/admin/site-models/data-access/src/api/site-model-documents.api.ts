import { apiCall, apiClient, baseApi, formDataBody, isConflict } from '@admin/shared/api-client';

import {
  mapSiteModelDocumentFile,
  mapSiteModelDocuments,
} from '../mappers/site-model-documents.mapper';

import type {
  SiteModelDocumentFile,
  SiteModelDocumentInput,
  SiteModelDocuments,
} from '@admin/site-models/model';

const documentsTag = (modelId: number) => ({
  type: 'SiteModels' as const,
  id: `documents-${modelId}`,
});

/** Documents of a model (KedrStore spec catalog/016): a PDF is uploaded first, then the whole list is saved. */
export const siteModelDocumentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSiteModelDocuments: build.query<SiteModelDocuments, number>({
      queryFn: (id, { signal }) =>
        apiCall(
          apiClient.GET('/api/admin/site-models/{id}/documents', {
            params: { path: { id } },
            signal,
          }),
          mapSiteModelDocuments,
        ),
      providesTags: (_result, _error, id) => [documentsTag(id)],
    }),
    uploadSiteModelDocumentFile: build.mutation<SiteModelDocumentFile, File>({
      queryFn: (file, { signal }) =>
        apiCall(
          apiClient.POST('/api/admin/site-models/document-files', {
            ...formDataBody({ file }),
            signal,
          }),
          mapSiteModelDocumentFile,
        ),
    }),
    setSiteModelDocuments: build.mutation<
      SiteModelDocuments,
      { modelId: number; version: number; items: SiteModelDocumentInput[] }
    >({
      queryFn: ({ modelId, version, items }, { signal }) =>
        apiCall(
          apiClient.PUT('/api/admin/site-models/{id}/documents', {
            params: { path: { id: modelId } },
            body: { version, items },
            signal,
          }),
          mapSiteModelDocuments,
        ),
      // A 409 (someone saved the list meanwhile) also reloads it, so «Скасувати» shows the current one.
      invalidatesTags: (_result, error, { modelId }) =>
        error && !isConflict(error) ? [] : [documentsTag(modelId)],
    }),
  }),
});

export const {
  useGetSiteModelDocumentsQuery,
  useSetSiteModelDocumentsMutation,
  useUploadSiteModelDocumentFileMutation,
} = siteModelDocumentsApi;
