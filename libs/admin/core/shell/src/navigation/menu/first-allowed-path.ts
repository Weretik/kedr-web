import { navigationGroups, overviewItem } from './navigation-groups';

/** The first menu page the role may view, in menu order: where the admin opens after sign-in. */
export const firstAllowedPath = (permissions: ReadonlySet<string>): string | null =>
  [overviewItem, ...navigationGroups.flatMap((group) => group.items)].find((item) =>
    permissions.has(item.permission),
  )?.to ?? null;
