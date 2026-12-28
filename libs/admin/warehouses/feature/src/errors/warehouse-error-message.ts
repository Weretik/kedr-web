import type { ApiError } from '@admin/shared/api-client';

const asApiError = (error: unknown): Partial<ApiError> =>
  typeof error === 'object' && error !== null ? (error as Partial<ApiError>) : {};

/** One Ukrainian sentence for a description that was not saved. */
export function warehouseErrorMessage(error: unknown): string {
  const { code, message, status } = asApiError(error);
  if (code === 'Forbidden' || status === 403) return 'Недостатньо прав, щоб змінити опис складу.';
  if (code === 'NotFound' || status === 404) return 'Цього складу вже немає в 1С. Оновіть список.';
  if (status === 400) return message?.trim() || 'Такий опис зберегти не можна.';
  return 'Не вдалося зберегти опис. Спробуйте ще раз.';
}
