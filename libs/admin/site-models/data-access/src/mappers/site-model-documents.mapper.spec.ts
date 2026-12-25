import { describe, expect, it } from 'vitest';

import { mapSiteModelDocumentFile, mapSiteModelDocuments } from './site-model-documents.mapper';

const file = { fileId: 11, fileName: 'a.pdf', sizeBytes: 5, url: 'https://cdn.example/a.pdf' };

describe('site model documents mapper', () => {
  it('maps the list with its version and an uploaded file', () => {
    const response = { version: 3, items: [{ id: 1, titleUk: 'Паспорт', titleRu: '', ...file }] };
    expect(mapSiteModelDocuments(response)).toEqual(response);
    expect(mapSiteModelDocumentFile(file)).toEqual({ fileId: 11, fileName: 'a.pdf', sizeBytes: 5 });
  });

  it('refuses an answer of another shape', () => {
    expect(() => mapSiteModelDocuments({ items: [] })).toThrow();
  });
});
