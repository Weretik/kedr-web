import { permissionActions, permissionCode } from '../entities/permission-catalog';

import type { PermissionAction, PermissionGroup } from '../entities/permission-catalog';

/** Actions a ticked action brings along: `delete` → edit and view, `edit` → view. */
const impliedBy = (action: PermissionAction): readonly PermissionAction[] =>
  permissionActions.slice(0, permissionActions.indexOf(action) + 1);

/** Actions an unticked action takes along: `view` → edit and delete, `edit` → delete. */
const dependentsOf = (action: PermissionAction): readonly PermissionAction[] =>
  permissionActions.slice(permissionActions.indexOf(action));

/** Ticks or unticks one action of a section and keeps the set closed (spec identity/003, R-2). */
export function toggleAction(
  permissions: ReadonlySet<string>,
  section: string,
  action: PermissionAction,
  on: boolean,
): ReadonlySet<string> {
  const next = new Set(permissions);
  const changed = on ? impliedBy(action) : dependentsOf(action);
  for (const item of changed) {
    const code = permissionCode(section, item);
    if (on) next.add(code);
    else next.delete(code);
  }
  return next;
}

/** The group checkbox: every action of every section in the group, or none of them. */
export function toggleGroup(
  permissions: ReadonlySet<string>,
  group: PermissionGroup,
  on: boolean,
): ReadonlySet<string> {
  const next = new Set(permissions);
  for (const section of group.sections)
    for (const action of section.actions) {
      const code = permissionCode(section.code, action);
      if (on) next.add(code);
      else next.delete(code);
    }
  return next;
}

export type GroupState = 'all' | 'some' | 'none';

export function groupState(permissions: ReadonlySet<string>, group: PermissionGroup): GroupState {
  const codes = group.sections.flatMap((section) =>
    section.actions.map((action) => permissionCode(section.code, action)),
  );
  const held = codes.filter((code) => permissions.has(code)).length;
  if (held === 0) return 'none';
  return held === codes.length ? 'all' : 'some';
}

export function toggleSpecial(
  permissions: ReadonlySet<string>,
  code: string,
  on: boolean,
): ReadonlySet<string> {
  const next = new Set(permissions);
  if (on) next.add(code);
  else next.delete(code);
  return next;
}
