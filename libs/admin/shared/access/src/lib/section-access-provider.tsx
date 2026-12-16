import { useMemo } from 'react';

import { SectionAccessContext } from './section-access';

import type { SectionAccess } from './section-access';
import type { ReactNode } from 'react';

interface SectionAccessProviderProps {
  value: SectionAccess;
  children: ReactNode;
}

/** Sets what the role may do for every page and panel inside it. */
export function SectionAccessProvider({ value, children }: SectionAccessProviderProps) {
  const { canEdit, canDelete } = value;
  const access = useMemo(() => ({ canEdit, canDelete }), [canEdit, canDelete]);
  return <SectionAccessContext.Provider value={access}>{children}</SectionAccessContext.Provider>;
}
