import {
  useGetSiteModelDocumentsQuery,
  useSetSiteModelDocumentsMutation,
  useUploadSiteModelDocumentFileMutation,
} from '@admin/site-models/data-access';
import { useState } from 'react';

import { useSiteModelDocumentDrafts } from './use-site-model-document-drafts';
import { siteModelDocumentsErrorMessage } from '../../errors/site-model-documents-error-message';
import {
  documentDraftTitleError,
  toDocumentInputs,
  withUploadedFile,
} from '../../model/site-model-document-drafts';

import type { SiteModelDocumentDraft } from '../../model/site-model-document-drafts';

/**
 * «Документи моделі»: nothing is sent until «Зберегти», which uploads the picked files one by one and then saves the
 * whole list. An uploaded file keeps its id in the draft, so a retry sends only what is missing.
 */
export function useSiteModelDocumentsEditor(modelId: number, onSaved: () => void) {
  const query = useGetSiteModelDocumentsQuery(modelId);
  const [upload] = useUploadSiteModelDocumentFileMutation();
  const [save] = useSetSiteModelDocumentsMutation();
  const drafts = useSiteModelDocumentDrafts(query.data);
  const [saving, setSaving] = useState(false);
  const [checked, setChecked] = useState(false);

  const reset = () => {
    drafts.discard();
    setChecked(false);
  };

  const submit = async () => {
    const { items, version } = drafts;
    if (version === undefined || saving) return;
    setChecked(true);
    if (items.some(documentDraftTitleError)) return;
    setSaving(true);
    drafts.setProblem(null);
    let ready = items;
    try {
      for (const item of items) {
        if (!item.upload) continue;
        const file = await upload(item.upload).unwrap();
        ready = ready.map((row) => (row.rowId === item.rowId ? withUploadedFile(row, file) : row));
        drafts.change(ready);
      }
      await save({ modelId, version, items: toDocumentInputs(ready) }).unwrap();
      reset();
      onSaved();
    } catch (cause) {
      drafts.setProblem(siteModelDocumentsErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  };

  return {
    drafts,
    loading: query.isLoading,
    loadError: query.isError && !query.data,
    retry: query.refetch,
    saving,
    titleError: (item: SiteModelDocumentDraft) =>
      checked ? documentDraftTitleError(item) : undefined,
    reset,
    submit,
  };
}
