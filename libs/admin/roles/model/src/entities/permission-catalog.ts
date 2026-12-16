/** What a role may do in a section; `edit` includes `view`, `delete` includes `edit`. */
export type PermissionAction = 'view' | 'edit' | 'delete';

export const permissionActions: readonly PermissionAction[] = ['view', 'edit', 'delete'];

/** A section of the admin menu and the actions it has endpoints for. */
export interface PermissionSection {
  code: string;
  title: string;
  actions: readonly PermissionAction[];
}

/** Sections in the order of one admin menu block. */
export interface PermissionGroup {
  title: string;
  sections: readonly PermissionSection[];
}

/** An action outside the sections, for example `extra.mobile-app`. */
export interface SpecialPermission {
  code: string;
  title: string;
}

/** The fixed catalog the backend serves; the admin ticks codes from it. */
export interface PermissionCatalog {
  groups: readonly PermissionGroup[];
  specials: readonly SpecialPermission[];
}

export const permissionCode = (section: string, action: PermissionAction): string =>
  `${section}:${action}`;
