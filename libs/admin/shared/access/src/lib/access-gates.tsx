import { useSectionAccess } from './section-access';

import type { ReactNode } from 'react';

interface AccessGateProps {
  children: ReactNode;
}

/** Shows its buttons only to a role that may change the section. */
export function CanEdit({ children }: AccessGateProps) {
  return useSectionAccess().canEdit ? children : null;
}

/** Shows its buttons only to a role that may delete in the section. */
export function CanDelete({ children }: AccessGateProps) {
  return useSectionAccess().canDelete ? children : null;
}
