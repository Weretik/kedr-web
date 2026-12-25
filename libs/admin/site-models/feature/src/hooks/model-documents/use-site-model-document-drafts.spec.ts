import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useSiteModelDocumentDrafts } from './use-site-model-document-drafts';

const saved = (version: number, titleUk: string) => ({
  version,
  items: [{ id: 1, fileId: 11, titleUk, titleRu: '', fileName: 'a.pdf', sizeBytes: 5, url: '' }],
});
const pdf = () => new File(['%PDF-'], 'n.pdf', { type: 'application/pdf' });

describe('useSiteModelDocumentDrafts', () => {
  it('keeps the edits and their version when the saved list reloads', () => {
    const { result, rerender } = renderHook(({ data }) => useSiteModelDocumentDrafts(data), {
      initialProps: { data: saved(3, 'Паспорт') },
    });
    act(() => result.current.rename('document-1', { titleUk: 'Інструкція' }));
    rerender({ data: saved(4, 'Чужа назва') });
    expect(result.current.version).toBe(3);
    expect(result.current.items[0].titleUk).toBe('Інструкція');
    act(() => result.current.discard());
    expect(result.current.version).toBe(4);
    expect(result.current.items[0].titleUk).toBe('Чужа назва');
  });

  it('stops at ten files', () => {
    const { result } = renderHook(() => useSiteModelDocumentDrafts({ version: 0, items: [] }));
    for (let count = 0; count < 10; count += 1) act(() => result.current.add(pdf()));
    expect(new Set(result.current.items.map((item) => item.rowId)).size).toBe(10);
    expect(result.current.canAdd).toBe(false);
  });
});
