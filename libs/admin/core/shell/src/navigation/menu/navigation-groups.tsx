import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';

import { businessBlocks } from '../blocks/business-blocks';
import { siteBlocks } from '../blocks/site-blocks';
import { staffBlocks } from '../blocks/staff-blocks';

import type { NavigationGroup, NavigationItem } from './navigation-item';

/** Standalone first item, outside every group. */
export const overviewItem: NavigationItem = {
  icon: <DashboardOutlinedIcon />,
  label: 'Огляд',
  permission: 'overview:view',
  to: '/dashboard',
};

/** Menu blocks («Navigation blocks» in docs/standards/admin/design-system.md); an empty block is hidden. */
export const navigationGroups: NavigationGroup[] = [
  ...businessBlocks,
  ...siteBlocks,
  ...staffBlocks,
];
