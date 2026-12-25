import { describe, expect, it } from 'vitest';

import {
  documentDraftTitleError,
  moveDocumentDraft,
  newDocumentDraft,
  toDocumentDraft,
  toDocumentInputs,
  withPickedFile,
  withUploadedFile,
} from './site-model-document-drafts';

const saved = toDocumentDraft({
  id: 1,
  fileId: 11,
  titleUk: ' Паспорт ',
  titleRu: '',
  fileName: 'a.pdf',
  sizeBytes: 5,
  url: '',
});
const file = new File(['%PDF-'], 'b.pdf', { type: 'application/pdf' });

describe('site model document drafts', () => {
  it('keeps the document when its file is replaced, until the new file is uploaded', () => {
    const picked = withPickedFile(saved, file);
    expect(picked).toMatchObject({ id: 1, fileId: null, fileName: 'b.pdf', upload: file });
    const uploaded = withUploadedFile(picked, { fileId: 12, fileName: 'b.pdf', sizeBytes: 5 });
    expect(uploaded.upload).toBeNull();
    expect(toDocumentInputs([uploaded])).toEqual([
      { id: 1, fileId: 12, titleUk: 'Паспорт', titleRu: '' },
    ]);
  });

  it('moves a document and stops at the ends', () => {
    const drafts = [saved, newDocumentDraft('new-1', file)];
    const order = (step: -1 | 1) => moveDocumentDraft(drafts, 'new-1', step).map((d) => d.rowId);
    expect(order(-1)).toEqual(['new-1', 'document-1']);
    expect(order(1)).toEqual(['document-1', 'new-1']);
  });

  it('needs a Ukrainian title', () => {
    expect(documentDraftTitleError(saved)).toBeUndefined();
    expect(documentDraftTitleError(newDocumentDraft('new-1', file))).toBe(
      'Напишіть назву українською.',
    );
  });
});
