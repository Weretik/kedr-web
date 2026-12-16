import { describe, expect, it } from 'vitest';

import { firstAllowedPath } from './first-allowed-path';

describe('firstAllowedPath', () => {
  it('opens «Огляд» for a role that may view it', () => {
    expect(firstAllowedPath(new Set(['overview:view', 'catalog.products:view']))).toBe(
      '/dashboard',
    );
  });

  it('opens the first section of the menu for a role without «Огляд»', () => {
    expect(firstAllowedPath(new Set(['site.articles:view', 'catalog.media:view']))).toBe('/media');
  });

  it('finds nothing for a role without rights', () => {
    expect(firstAllowedPath(new Set(['extra.mobile-app']))).toBeNull();
  });
});
