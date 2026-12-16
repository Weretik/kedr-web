import { createContext, useContext } from 'react';

/** What the signed-in role may do in the section of the current page (spec identity/003, stage 3). */
export interface SectionAccess {
  canEdit: boolean;
  canDelete: boolean;
}

/**
 * Outside a guarded section every action shows: the backend checks each request anyway,
 * and the app sets the real access on every section route.
 */
const fullAccess: SectionAccess = { canEdit: true, canDelete: true };

export const SectionAccessContext = createContext<SectionAccess>(fullAccess);

export function useSectionAccess(): SectionAccess {
  return useContext(SectionAccessContext);
}
