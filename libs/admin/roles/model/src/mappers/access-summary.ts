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

/** Only the locked «SEO-адмін» holds it (spec identity/004); the catalog of rights does not offer it. */
const changesSeo = (permissions: ReadonlySet<string>): boolean => permissions.has('extra.seo');

/** «Доступ» column of the list: «Усе» (with or without the SEO changes), the menu blocks the role may view, or «—». */
export function roleAccessSummary(
  permissions: ReadonlySet<string>,
  isLocked: boolean,
  catalog: PermissionCatalog,
): string {
  if (isLocked || allCodes(catalog).every((code) => permissions.has(code)))
    return changesSeo(permissions) ? 'Усе' : 'Усе, крім змін SEO';
  const groups = catalog.groups
    .filter((group) =>
      group.sections.some((section) => permissions.has(permissionCode(section.code, 'view'))),
    )
    .map((group) => group.title);
  return groups.length > 0 ? groups.join(', ') : '—';
}

/** What the view panel says of a locked role instead of its rights. */
export const lockedRoleNote = (permissions: ReadonlySet<string>): string =>
  changesSeo(permissions)
    ? 'Роль має всі права, зокрема на нові розділи, і лише вона змінює SEO. Змінити або видалити цю роль не можна.'
    : 'Роль має всі права, зокрема на нові розділи, а SEO лише переглядає. Змінити або видалити цю роль не можна.';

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
