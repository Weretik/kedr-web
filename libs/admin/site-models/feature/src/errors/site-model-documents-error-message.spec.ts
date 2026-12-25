import { describe, expect, it } from 'vitest';

import { siteModelDocumentsErrorMessage } from './site-model-documents-error-message';

describe('siteModelDocumentsErrorMessage', () => {
  it.each([
    [{ status: 409 }, /вже змінив інший користувач/],
    [{ status: 400 }, /справжній PDF/],
    [{ status: 413 }, /більший за 20 МБ/],
    [{ status: 503 }, /Сховище файлів/],
    [undefined, /Не вдалося зберегти/],
  ])('explains %o', (error, message) => {
    expect(siteModelDocumentsErrorMessage(error)).toMatch(message);
  });
});
