import { siteModelDocumentFileError, siteModelDocumentsMax } from '@admin/site-models/model';
import { useRef, useState } from 'react';

import {
  moveDocumentDraft,
  newDocumentDraft,
  toDocumentDraft,
  withPickedFile,
} from '../../model/site-model-document-drafts';

import type { SiteModelDocumentDraft } from '../../model/site-model-document-drafts';
import type { SiteModelDocuments } from '@admin/site-models/model';

/** The unsaved list and the version it started from. */
interface Draft {
  version: number;
  items: SiteModelDocumentDraft[];
}

/** The list being edited: the saved one until the first change, then a draft that a reload does not overwrite. */
export function useSiteModelDocumentDrafts(saved: SiteModelDocuments | undefined) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const added = useRef(0);

  const version = draft?.version ?? saved?.version;
  const items = draft?.items ?? saved?.items.map(toDocumentDraft) ?? [];

  const change = (next: SiteModelDocumentDraft[]) => {
    setProblem(null);
    if (version !== undefined) setDraft({ version, items: next });
  };
  const changeOne = (
    rowId: string,
    update: (item: SiteModelDocumentDraft) => SiteModelDocumentDraft,
  ) => change(items.map((item) => (item.rowId === rowId ? update(item) : item)));
  const pick = (file: File, use: () => void) => {
    const refusal = siteModelDocumentFileError(file);
    if (refusal) setProblem(`${file.name}: ${refusal}`);
    else use();
  };

  return {
    version,
    items,
    changed: draft !== null,
    canAdd: items.length < siteModelDocumentsMax,
    problem,
    setProblem,
    change,
    add: (file: File) =>
      pick(file, () => {
        added.current += 1;
        change([...items, newDocumentDraft(`new-${added.current}`, file)]);
      }),
    replace: (rowId: string, file: File) =>
      pick(file, () => changeOne(rowId, (item) => withPickedFile(item, file))),
    rename: (rowId: string, titles: { titleUk?: string; titleRu?: string }) =>
      changeOne(rowId, (item) => ({ ...item, ...titles })),
    move: (rowId: string, step: -1 | 1) => change(moveDocumentDraft(items, rowId, step)),
    remove: (rowId: string) => change(items.filter((item) => item.rowId !== rowId)),
    discard: () => {
      setDraft(null);
      setProblem(null);
    },
  };
}
