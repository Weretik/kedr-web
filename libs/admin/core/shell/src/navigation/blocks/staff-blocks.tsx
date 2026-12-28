import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';

import { reportsBlock } from './reports-block';

import type { NavigationGroup } from '../menu/navigation-item';

/** Blocks of own work, reports and system control: Робота, Звіти, Система. */
export const staffBlocks: NavigationGroup[] = [
  {
    icon: <AssignmentOutlinedIcon />,
    id: 'work',
    label: 'Робота',
    items: [
      {
        icon: <TaskAltOutlinedIcon />,
        label: 'Мої задачі',
        permission: 'work.tasks:view',
        to: '/my-tasks',
      },
    ],
  },
  reportsBlock,
  {
    icon: <SettingsOutlinedIcon />,
    id: 'system',
    label: 'Система',
    items: [
      {
        icon: <ManageAccountsOutlinedIcon />,
        label: 'Користувачі',
        permission: 'system.users:view',
        to: '/users',
      },
      {
        icon: <BadgeOutlinedIcon />,
        label: 'Співробітники 1С',
        permission: 'system.one-c-employees:view',
        to: '/one-c-employees',
      },
      {
        icon: <AdminPanelSettingsOutlinedIcon />,
        label: 'Ролі та доступ',
        permission: 'system.roles:view',
        to: '/roles',
      },
      {
        icon: <ScheduleOutlinedIcon />,
        label: 'Фонові задачі',
        permission: 'system.background-tasks:view',
        to: '/background-tasks',
      },
      {
        icon: <AssessmentOutlinedIcon />,
        label: 'Звіт роботи',
        permission: 'system.work-report:view',
        to: '/work-report',
      },
      {
        icon: <AccountBalanceOutlinedIcon />,
        label: 'Реквізити',
        permission: 'system.requisites:view',
        to: '/company-requisites',
      },
    ],
  },
];
