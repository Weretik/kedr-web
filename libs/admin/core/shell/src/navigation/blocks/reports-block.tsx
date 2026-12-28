import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';

import type { NavigationGroup } from '../menu/navigation-item';

const permission = 'reports.sales:view';

/** «Звіти»: three pages, their reports are tabs inside (spec admin/reports/003 R-38). */
export const reportsBlock: NavigationGroup = {
  icon: <BarChartOutlinedIcon />,
  id: 'reports',
  label: 'Звіти',
  items: [
    {
      icon: <InsightsOutlinedIcon />,
      label: 'Аналіз продажів',
      permission,
      tabs: [
        '/reports/overview',
        '/reports/sales-by-month',
        '/reports/sales-deviations',
        '/reports/buyer-flow',
        '/reports/abc',
        '/reports/seasonality',
        '/reports/buyer-suggestions',
      ],
      to: '/reports/overview',
    },
    {
      icon: <Inventory2OutlinedIcon />,
      label: 'Аналіз складу',
      permission,
      tabs: [
        '/reports/stock/summary',
        '/reports/stock/slow',
        '/reports/stock/purchases',
        '/reports/stock/forecast',
        '/reports/stock/turnover',
        '/reports/stock/discrepancies',
      ],
      to: '/reports/stock/summary',
    },
    {
      icon: <UploadFileOutlinedIcon />,
      label: 'Дані',
      permission,
      tabs: ['/reports/uploads', '/reports/matching', '/reports/name-links'],
      to: '/reports/uploads',
    },
  ],
};
