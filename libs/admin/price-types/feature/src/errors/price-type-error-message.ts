import type { ApiError } from '@admin/shared/api-client';

const asApiError = (error: unknown): Partial<ApiError> =>
  typeof error === 'object' && error !== null ? (error as Partial<ApiError>) : {};

/** One Ukrainian sentence for a failed currency change; the server words the retail-type refusal. */
export function priceTypeErrorMessage(error: unknown): string {
  const apiError = asApiError(error);
  if (apiError.code === 'Forbidden' || apiError.status === 403)
    return 'Недостатньо прав, щоб змінити валюту.';
  if (apiError.code === 'NotFound' || apiError.status === 404)
    return 'Цього типу ціни вже немає. Оновіть список.';
  if (apiError.status === 409 || apiError.status === 400)
    return apiError.message?.trim() || 'Цю валюту встановити не можна.';
  return 'Не вдалося зберегти валюту. Спробуйте ще раз.';
}
