/** The admin's «Показувати на сайті» choice; it wins over the 1C flag (backend spec catalog/014). */
export type ProductSiteVisibility = 'asOneC' | 'shown' | 'hidden';

/** What the site uses, what 1C sent, and the admin's choice. */
export interface ProductSiteVisibilityState {
  exportToSite: boolean;
  exportToSiteOneC: boolean;
  siteVisibility: ProductSiteVisibility;
}

export interface SiteVisibilityOption {
  value: ProductSiteVisibility;
  label: string;
}

const yesNo = (value: boolean) => (value ? 'Так' : 'Ні');

/** The read-only text of the product page (R-001). */
export function describeSiteVisibility(state: ProductSiteVisibilityState): string {
  if (state.siteVisibility === 'asOneC') return `${yesNo(state.exportToSite)}, як в 1С`;
  return `${yesNo(state.exportToSite)} (вручну) · в 1С: ${yesNo(state.exportToSiteOneC)}`;
}

/** The options of the edit panel; the first one names the 1C value (R-002). */
export function siteVisibilityOptions(exportToSiteOneC: boolean): SiteVisibilityOption[] {
  return [
    { value: 'asOneC', label: `Як в 1С (${yesNo(exportToSiteOneC).toLowerCase()})` },
    { value: 'shown', label: 'Так' },
    { value: 'hidden', label: 'Ні' },
  ];
}
