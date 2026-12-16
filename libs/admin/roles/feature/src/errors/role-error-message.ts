import type { ApiError } from '@admin/shared/api-client';

const asApiError = (error: unknown): Partial<ApiError> =>
  typeof error === 'object' && error !== null ? (error as Partial<ApiError>) : {};

/** One Ukrainian sentence for a failed role save or delete; the server words its own refusals. */
export function roleErrorMessage(error: unknown): string {
  const apiError = asApiError(error);
  if (apiError.status === 403) return 'Недостатньо прав для цієї дії з ролями.';
  if (apiError.status === 404) return 'Цієї ролі вже немає. Оновіть список.';
  if (apiError.status === 409)
    return apiError.message?.trim() || 'Роль щойно змінив хтось інший. Відкрийте її знову.';
  if (apiError.status === 400) return apiError.message?.trim() || 'Перевірте поля ролі.';
  return 'Не вдалося зберегти роль. Спробуйте ще раз.';
}
