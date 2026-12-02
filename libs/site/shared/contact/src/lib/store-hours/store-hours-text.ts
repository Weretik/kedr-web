import type { CompanyStore, StoreDay } from '@site/core/config';

const DAYS: readonly StoreDay[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const SHORT_DAYS = {
  uk: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
} as const;

const time = (value: string) => value.replace(/^0/, '');

/** Opening hours as one short line per group of days, e.g. `Пн–Пт 9:00–16:00`; empty while the hours are unknown. */
export function formatStoreHours(store: CompanyStore | null, locale: 'uk' | 'ru'): string[] {
  if (!store) return [];
  return store.hours.map(({ days, opens, closes }) => {
    const indexes = days.map((day) => DAYS.indexOf(day)).sort((a, b) => a - b);
    const names = SHORT_DAYS[locale];
    const contiguous = indexes.every((value, i) => i === 0 || value === indexes[i - 1] + 1);
    const label =
      contiguous && indexes.length > 1
        ? `${names[indexes[0]]}–${names[indexes[indexes.length - 1]]}`
        : indexes.map((index) => names[index]).join(', ');
    return `${label} ${time(opens)}–${time(closes)}`;
  });
}
