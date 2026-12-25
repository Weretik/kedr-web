import { describe, expect, it } from 'vitest';

import {
  siteModelDocumentFileError,
  siteModelDocumentMaxBytes,
  siteModelDocumentSize,
} from './site-model-document-rules';

describe('site model document rules', () => {
  it('takes a PDF up to 20 MB', () => {
    const pdf = { type: 'application/pdf', size: siteModelDocumentMaxBytes };
    expect(siteModelDocumentFileError(pdf)).toBeUndefined();
    expect(siteModelDocumentFileError({ ...pdf, size: pdf.size + 1 })).toBe(
      'Файл більший за 20 МБ.',
    );
    expect(siteModelDocumentFileError({ ...pdf, size: 0 })).toBe('Файл порожній.');
    expect(siteModelDocumentFileError({ type: 'image/png', size: 5 })).toBe('Оберіть файл PDF.');
  });

  it.each([
    [10, '1 КБ'],
    [350 * 1024, '350 КБ'],
    [2.44 * 1024 * 1024, '2,4 МБ'],
  ])('shows %d bytes as %s', (bytes, label) => {
    expect(siteModelDocumentSize(bytes)).toBe(label);
  });
});
