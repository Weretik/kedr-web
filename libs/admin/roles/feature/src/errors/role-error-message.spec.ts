import { describe, expect, it } from 'vitest';

import { roleErrorMessage } from './role-error-message';

describe('roleErrorMessage', () => {
  it('shows the server text of a refused title and a fallback for a stale version', () => {
    expect(roleErrorMessage({ status: 409, message: 'Роль з такою назвою вже є.' })).toBe(
      'Роль з такою назвою вже є.',
    );
    expect(roleErrorMessage({ status: 409 })).toBe(
      'Роль щойно змінив хтось інший. Відкрийте її знову.',
    );
  });

  it('names missing rights and a gone role', () => {
    expect(roleErrorMessage({ status: 403 })).toBe('Недостатньо прав для цієї дії з ролями.');
    expect(roleErrorMessage({ status: 404 })).toBe('Цієї ролі вже немає. Оновіть список.');
    expect(roleErrorMessage(new Error('network'))).toBe(
      'Не вдалося зберегти роль. Спробуйте ще раз.',
    );
  });
});
