import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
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
    items: [{ icon: <TaskAltOutlinedIcon />, label: 'Мої задачі', to: '/my-tasks' }],
  },
  {
    icon: <BarChartOutlinedIcon />,
    id: 'reports',
    label: 'Звіти',
    items: [
      {
        access: 'admin',
        icon: <BarChartOutlinedIcon />,
        label: 'Продажі по місяцях',
        to: '/reports/sales-by-month',
      },
      {
        access: 'admin',
        icon: <TrendingDownOutlinedIcon />,
        label: 'Провисання та понаднорма',
        to: '/reports/sales-deviations',
      },
      {
        access: 'admin',
        icon: <UploadFileOutlinedIcon />,
        label: 'Завантаження продажів',
        to: '/reports/sales-uploads',
      },
      {
        access: 'admin',
        icon: <LinkOutlinedIcon />,
        label: 'Звʼязки назв',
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
        access: 'admin',
        icon: <AccountBalanceOutlinedIcon />,
        label: 'Реквізити',
        to: '/company-requisites',
      },
      {
        access: 'userManagement',
        icon: <ManageAccountsOutlinedIcon />,
        label: 'Користувачі',
        to: '/users',
      },
      {
        access: 'userManagement',
        icon: <AssessmentOutlinedIcon />,
        label: 'Звіт роботи',
        to: '/work-report',
      },
      {
        access: 'admin',
        icon: <ScheduleOutlinedIcon />,
        label: 'Фонові задачі',
        to: '/background-tasks',
      },
    ],
  },
];
