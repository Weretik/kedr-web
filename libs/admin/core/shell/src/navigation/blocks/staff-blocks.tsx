import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';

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
  {
    icon: <BarChartOutlinedIcon />,
    id: 'reports',
    label: 'Звіти',
    items: [
      {
        icon: <InsightsOutlinedIcon />,
        label: 'Огляд продажів',
        permission: 'reports.sales:view',
        to: '/reports/overview',
      },
      {
        icon: <BarChartOutlinedIcon />,
        label: 'Продажі по місяцях',
        permission: 'reports.sales:view',
        to: '/reports/sales-by-month',
      },
      {
        icon: <TrendingDownOutlinedIcon />,
        label: 'Провисання та понаднорма',
        permission: 'reports.sales:view',
        to: '/reports/sales-deviations',
      },
      {
        icon: <UploadFileOutlinedIcon />,
        label: 'Завантаження продажів',
        permission: 'reports.sales:view',
        to: '/reports/sales-uploads',
      },
      {
        icon: <LinkOutlinedIcon />,
        label: 'Звʼязки назв',
        permission: 'reports.sales:view',
        to: '/reports/name-links',
      },
    ],
  },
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
