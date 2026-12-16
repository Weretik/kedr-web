import { permissionActions, permissionCode } from '../entities/permission-catalog';

import type { PermissionCatalog, PermissionGroup } from '../entities/permission-catalog';

const actionNames = { view: 'перегляд', edit: 'редагування', delete: 'видалення' } as const;

const allCodes = (catalog: PermissionCatalog): string[] => [
  ...catalog.groups.flatMap((group) =>
    group.sections.flatMap((section) =>
      section.actions.map((action) => permissionCode(section.code, action)),
    ),
  ),
  ...catalog.specials.map((special) => special.code),
];

/** «Доступ» column of the list: «Усе», the menu blocks the role may view, or «—». */
export function roleAccessSummary(
  permissions: ReadonlySet<string>,
  isLocked: boolean,
  catalog: PermissionCatalog,
): string {
  if (isLocked || allCodes(catalog).every((code) => permissions.has(code))) return 'Усе';
  const groups = catalog.groups
    .filter((group) =>
      group.sections.some((section) => permissions.has(permissionCode(section.code, 'view'))),
    )
    .map((group) => group.title);
  return groups.length > 0 ? groups.join(', ') : '—';
}

/** One line under a group in the read-only panel, for example «перегляд 7 · редагування 2». */
export function groupSummary(permissions: ReadonlySet<string>, group: PermissionGroup): string {
  const parts = permissionActions
    .map((action) => {
      const count = group.sections.filter((section) =>
        permissions.has(permissionCode(section.code, action)),
      ).length;
      return count > 0 ? `${actionNames[action]} ${count}` : null;
    })
    .filter((part): part is string => part !== null);
  return parts.length > 0 ? parts.join(' · ') : 'немає доступу';
}

/** A role that opens no admin section: its users see an empty admin. */
export const opensNoSection = (permissions: ReadonlySet<string>, isLocked: boolean): boolean =>
  !isLocked && ![...permissions].some((code) => code.endsWith(':view'));
