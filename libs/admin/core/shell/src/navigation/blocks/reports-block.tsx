import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import CompareArrowsOutlinedIcon from '@mui/icons-material/CompareArrowsOutlined';
import DonutLargeOutlinedIcon from '@mui/icons-material/DonutLargeOutlined';
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined';
import HourglassBottomOutlinedIcon from '@mui/icons-material/HourglassBottomOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import JoinInnerOutlinedIcon from '@mui/icons-material/JoinInnerOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';

import type { NavigationGroup, NavigationItem } from '../menu/navigation-item';
import type { ReactElement } from 'react';

const item = (section: string, label: string, to: string, icon: ReactElement): NavigationItem => ({
  icon,
  label,
  permission: 'reports.sales:view',
  section,
  to,
});

/** «Звіти»: «Аналіз» of sales, «Склад» (spec admin/reports/003 R-25) and «Дані». */
export const reportsBlock: NavigationGroup = {
  icon: <BarChartOutlinedIcon />,
  id: 'reports',
  label: 'Звіти',
  items: [
    item('Аналіз', 'Огляд продажів', '/reports/overview', <InsightsOutlinedIcon />),
    item('Аналіз', 'Продажі по місяцях', '/reports/sales-by-month', <BarChartOutlinedIcon />),
    item(
      'Аналіз',
      'Провисання та понаднорма',
      '/reports/sales-deviations',
      <TrendingDownOutlinedIcon />,
    ),
    item('Аналіз', 'Нові й втрачені', '/reports/buyer-flow', <GroupAddOutlinedIcon />),
    item('Аналіз', 'ABC і великі покупці', '/reports/abc', <DonutLargeOutlinedIcon />),
    item('Аналіз', 'Сезонність', '/reports/seasonality', <CalendarMonthOutlinedIcon />),
    item('Аналіз', 'Що запропонувати', '/reports/buyer-suggestions', <LightbulbOutlinedIcon />),
    item('Склад', 'Склад: підсумок', '/reports/stock/summary', <Inventory2OutlinedIcon />),
    item('Склад', 'Залежі', '/reports/stock/slow', <HourglassBottomOutlinedIcon />),
    item('Склад', 'Закупки', '/reports/stock/purchases', <ShoppingCartOutlinedIcon />),
    item('Склад', 'Що закупити', '/reports/stock/forecast', <AddShoppingCartOutlinedIcon />),
    item('Склад', 'Оборотність', '/reports/stock/turnover', <AutorenewOutlinedIcon />),
    item('Склад', 'Розбіжності', '/reports/stock/discrepancies', <CompareArrowsOutlinedIcon />),
    item('Дані', 'Завантаження даних', '/reports/uploads', <UploadFileOutlinedIcon />),
    item('Дані', 'Зіставлення', '/reports/matching', <JoinInnerOutlinedIcon />),
    item('Дані', 'Звʼязки назв', '/reports/name-links', <LinkOutlinedIcon />),
  ],
};
