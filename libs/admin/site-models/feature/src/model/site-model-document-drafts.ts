import type {
  SiteModelDocument,
  SiteModelDocumentFile,
  SiteModelDocumentInput,
} from '@admin/site-models/model';

/** A document as the panel edits it; `upload` is a picked file that is not on the server yet. */
export interface SiteModelDocumentDraft {
  /** Tells the rows apart, also before a new document has an id. */
  rowId: string;
  id: number | null;
  fileId: number | null;
  upload: File | null;
  fileName: string;
  sizeBytes: number;
  titleUk: string;
  titleRu: string;
}

export const toDocumentDraft = (document: SiteModelDocument): SiteModelDocumentDraft => ({
  rowId: `document-${document.id}`,
  id: document.id,
  fileId: document.fileId,
  upload: null,
  fileName: document.fileName,
  sizeBytes: document.sizeBytes,
  titleUk: document.titleUk,
  titleRu: document.titleRu,
});

const pickedFile = (file: File) => ({
  fileId: null,
  upload: file,
  fileName: file.name,
  sizeBytes: file.size,
});

export const newDocumentDraft = (rowId: string, file: File): SiteModelDocumentDraft => ({
  rowId,
  id: null,
  titleUk: '',
  titleRu: '',
  ...pickedFile(file),
});

export const withPickedFile = (
  draft: SiteModelDocumentDraft,
  file: File,
): SiteModelDocumentDraft => ({ ...draft, ...pickedFile(file) });

/** The file is on the server: a repeated save does not send it again. */
export const withUploadedFile = (
  draft: SiteModelDocumentDraft,
  file: SiteModelDocumentFile,
): SiteModelDocumentDraft => ({ ...draft, ...file, upload: null });

/** Swaps the document with its neighbour; nothing changes at the ends. */
export function moveDocumentDraft(
  drafts: readonly SiteModelDocumentDraft[],
  rowId: string,
  step: -1 | 1,
): SiteModelDocumentDraft[] {
  const from = drafts.findIndex((draft) => draft.rowId === rowId);
  const to = from + step;
  const moved = [...drafts];
  if (from < 0 || to < 0 || to >= drafts.length) return moved;
  [moved[from], moved[to]] = [moved[to], moved[from]];
  return moved;
}

export const documentDraftTitleError = (draft: SiteModelDocumentDraft): string | undefined =>
  draft.titleUk.trim() ? undefined : 'Напишіть назву українською.';

/** The list to save; every file is uploaded by now. */
export const toDocumentInputs = (
  drafts: readonly SiteModelDocumentDraft[],
): SiteModelDocumentInput[] =>
  drafts.flatMap(({ fileId, id, titleRu, titleUk }) =>
    fileId === null ? [] : [{ id, fileId, titleUk: titleUk.trim(), titleRu: titleRu.trim() }],
  );
