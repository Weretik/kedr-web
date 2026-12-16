interface ReportApiError {
  code?: string;
  status?: number;
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

/**
 * One Ukrainian sentence for a failed report request. The backend explains a bad file or a bad
 * value in Ukrainian, so its first field message is shown as is.
 */
export function reportErrorMessage(error: unknown, notFound: string): string {
  const value = typeof error === 'object' && error !== null ? (error as ReportApiError) : {};
  const fieldMessage = Object.values(value.fieldErrors ?? {}).flat()[0];
  if (fieldMessage) return fieldMessage;
  if (value.code === 'Forbidden') return 'Звіти доступні лише адміністратору.';
  if (value.code === 'NotFound') return notFound;
  if ((value.code === 'Validation' || value.status === 409) && value.message) return value.message;
  if (value.code === 'Network') return 'Сервер недоступний. Перевірте зʼєднання.';
  return 'Не вдалося виконати запит. Спробуйте ще раз.';
}
