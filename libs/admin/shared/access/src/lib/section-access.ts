import { createContext, useContext } from 'react';

/** What the signed-in role may do in the section of the current page (spec identity/003, stage 3). */
export interface SectionAccess {
  canEdit: boolean;
  canDelete: boolean;
  /** SEO texts and page addresses inside the section: «SEO-адмін» only (spec identity/004). */
  canEditSeo: boolean;
}

/**
 * Outside a guarded section every action shows: the backend checks each request anyway,
 * and the app sets the real access on every section route.
 */
const fullAccess: SectionAccess = { canEdit: true, canDelete: true, canEditSeo: true };

export const SectionAccessContext = createContext<SectionAccess>(fullAccess);

/** The hint of a read-only SEO field. */
export const seoReadOnlyHint = 'Змінює лише SEO-адмін';

export function useSectionAccess(): SectionAccess {
  return useContext(SectionAccessContext);
}
