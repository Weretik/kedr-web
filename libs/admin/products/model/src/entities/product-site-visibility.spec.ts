import { describe, expect, it } from 'vitest';

import { describeSiteVisibility, siteVisibilityOptions } from './product-site-visibility';

describe('product site visibility', () => {
  it('says the result follows 1C when there is no manual choice (R-001)', () => {
    expect(
      describeSiteVisibility({
        exportToSite: true,
        exportToSiteOneC: true,
        siteVisibility: 'asOneC',
      }),
    ).toBe('Так, як в 1С');
    expect(
      describeSiteVisibility({
        exportToSite: false,
        exportToSiteOneC: false,
        siteVisibility: 'asOneC',
      }),
    ).toBe('Ні, як в 1С');
  });

  it('names the manual choice and the 1C value (R-001, SC-001)', () => {
    expect(
      describeSiteVisibility({
        exportToSite: false,
        exportToSiteOneC: true,
        siteVisibility: 'hidden',
      }),
    ).toBe('Ні (вручну) · в 1С: Так');
    expect(
      describeSiteVisibility({
        exportToSite: true,
        exportToSiteOneC: false,
        siteVisibility: 'shown',
      }),
    ).toBe('Так (вручну) · в 1С: Ні');
  });

  it('offers the three options with the 1C value in the first (R-002)', () => {
    expect(siteVisibilityOptions(true)).toEqual([
      { value: 'asOneC', label: 'Як в 1С (так)' },
      { value: 'shown', label: 'Так' },
      { value: 'hidden', label: 'Ні' },
    ]);
    expect(siteVisibilityOptions(false)[0].label).toBe('Як в 1С (ні)');
  });
});
