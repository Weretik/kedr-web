import {
  canDeleteMedia,
  canDeleteRoles,
  canEditCatalog,
  canEditPriceTypes,
  canEditRoles,
  useAdminSession,
} from '@admin/core/auth';

/** Whether the signed-in user may change the catalog. */
export function useCanEditCatalog(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canEditCatalog(session.user);
}

/** Whether the signed-in user may change the currency of a price type. */
export function useCanEditPriceTypes(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canEditPriceTypes(session.user);
}

/** Whether the signed-in user may delete media files. */
export function useCanDeleteMedia(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canDeleteMedia(session.user);
}

/** Whether the signed-in user may create and change roles on «Ролі та доступ». */
export function useCanEditRoles(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canEditRoles(session.user);
}

export function useCanDeleteRoles(): boolean {
  const session = useAdminSession();
  return session.status === 'authenticated' && canDeleteRoles(session.user);
}

export function useSignedInUserName(): string | null {
  const session = useAdminSession();
  return session.status === 'authenticated' ? session.user.fullName : null;
}

export function useSignedInUserId(): string | null {
  const session = useAdminSession();
  return session.status === 'authenticated' ? session.user.id : null;
}
