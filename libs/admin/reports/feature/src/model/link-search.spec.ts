import { describe, expect, it } from 'vitest';

import { initialLinkSearch } from './link-search';

describe('initialLinkSearch', () => {
  it('drops the unit at the end and extra spaces', () => {
    expect(initialLinkSearch('Ручка  Апекс AL (шт.)')).toBe('Ручка Апекс AL');
    expect(initialLinkSearch('ОРІОН ТОВ')).toBe('ОРІОН ТОВ');
  });
});
