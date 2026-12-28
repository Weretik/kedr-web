import { navigationGroups } from './navigation-groups';

/**
 * What counts as one page for the route animation: the address itself, or the menu item when the
 * address is one of its tabs, so the page and its tab row stay in place while the tabs change.
 */
export const pageKey = (pathname: string): string =>
  navigationGroups
    .flatMap((group) => group.items)
    .find((item) => item.tabs?.includes(pathname.replace(/\/+$/, '')))?.to ?? pathname;
