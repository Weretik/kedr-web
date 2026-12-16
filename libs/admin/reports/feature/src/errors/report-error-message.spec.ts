import { describe, expect, it } from 'vitest';

import { reportErrorMessage } from './report-error-message';

describe('reportErrorMessage', () => {
  it('shows the backend message about the file', () => {
    expect(
      reportErrorMessage(
        { code: 'Validation', message: 'x', fieldErrors: { file: ['Файл не схожий на звіт 1С.'] } },
        'Не знайдено.',
      ),
    ).toBe('Файл не схожий на звіт 1С.');
  });

  it('uses the page text for a missing record and a general text otherwise', () => {
    expect(reportErrorMessage({ code: 'NotFound' }, 'Місяць не знайдено.')).toBe(
      'Місяць не знайдено.',
    );
    expect(reportErrorMessage({ code: 'Forbidden' }, '')).toBe(
      'Звіти доступні лише адміністратору.',
    );
    expect(reportErrorMessage(new Error('boom'), '')).toBe(
      'Не вдалося виконати запит. Спробуйте ще раз.',
    );
  });

  it('shows the backend text of a conflict', () => {
    expect(
      reportErrorMessage(
        { code: 'Unknown', status: 409, message: 'Цей місяць саме завантажується.' },
        '',
      ),
    ).toBe('Цей місяць саме завантажується.');
  });
});
