import { FALLBACK_COMPANY_STORE } from '@site/core/config';

import { formatStoreHours } from './store-hours-text';

describe('formatStoreHours', () => {
  it('groups weekdays into a range', () => {
    expect(formatStoreHours(FALLBACK_COMPANY_STORE, 'uk')).toEqual(['Пн–Пт 9:00–16:00']);
  });

  it('lists separate days and uses the language of the page', () => {
    const store = {
      ...FALLBACK_COMPANY_STORE,
      hours: [
        { days: ['Monday', 'Friday'], opens: '09:00', closes: '16:00' },
        { days: ['Sunday'], opens: '10:00', closes: '14:30' },
      ],
    } as const;
    expect(formatStoreHours({ ...store, hours: [...store.hours] }, 'ru')).toEqual([
      'Пн, Пт 9:00–16:00',
      'Вс 10:00–14:30',
    ]);
  });

  it('returns nothing while the store is unknown', () => {
    expect(formatStoreHours(null, 'uk')).toEqual([]);
  });
});
