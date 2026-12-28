import { isConflict } from '@admin/shared/api-client';

const statusOf = (error: unknown) =>
  typeof error === 'object' && error !== null && 'status' in error ? error.status : undefined;

/** One Ukrainian sentence for a failed upload or save of the model's documents. */
export function siteModelDocumentsErrorMessage(error: unknown): string {
  if (isConflict(error))
    return 'Документи вже змінив інший користувач. Натисніть «Скасувати» й внесіть зміни ще раз.';
  switch (statusOf(error)) {
    case 400:
      return 'Файл або назва не підходять. Потрібен справжній PDF до 20 МБ.';
    case 403:
      return 'Недостатньо прав для цієї дії.';
    case 404:
      return 'Модель не знайдено: оновіть сторінку.';
    case 413:
      return 'Файл більший за 20 МБ.';
    case 503:
      return 'Сховище файлів зараз недоступне. Спробуйте пізніше.';
    default:
      return 'Не вдалося зберегти. Спробуйте ще раз.';
  }
}
