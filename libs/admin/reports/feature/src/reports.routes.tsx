import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';

const page = <Name extends string>(load: () => Promise<Record<Name, ComponentType>>, name: Name) =>
  lazy(() => load().then((module) => ({ default: module[name] })));

const SalesOverviewPage = page(
  () => import('./pages/sales/sales-overview-page'),
  'SalesOverviewPage',
);
const SalesByMonthPage = page(
  () => import('./pages/sales/sales-by-month-page'),
  'SalesByMonthPage',
);
const SalesDeviationsPage = page(
  () => import('./pages/sales/sales-deviations-page'),
  'SalesDeviationsPage',
);
const NameLinksPage = page(() => import('./pages/sales/name-links-page'), 'NameLinksPage');
// Sales insights (spec admin/reports/002 R-20…R-23).
const BuyerFlowPage = page(() => import('./pages/insights/buyer-flow-page'), 'BuyerFlowPage');
const SalesAbcPage = page(() => import('./pages/insights/sales-abc-page'), 'SalesAbcPage');
const SeasonalityPage = page(() => import('./pages/insights/seasonality-page'), 'SeasonalityPage');
const BuyerSuggestionsPage = page(
  () => import('./pages/insights/buyer-suggestions-page'),
  'BuyerSuggestionsPage',
);
// «Склад» and «Дані» (spec admin/reports/003 R-25).
const StockSummaryPage = page(() => import('./pages/stock/stock-summary-page'), 'StockSummaryPage');
const StockSlowPage = page(() => import('./pages/stock/stock-slow-page'), 'StockSlowPage');
const StockPurchasesPage = page(
  () => import('./pages/stock/stock-purchases-page'),
  'StockPurchasesPage',
);
const StockForecastPage = page(
  () => import('./pages/stock/stock-forecast-page'),
  'StockForecastPage',
);
const StockTurnoverPage = page(
  () => import('./pages/stock/stock-turnover-page'),
  'StockTurnoverPage',
);
const StockDiscrepanciesPage = page(
  () => import('./pages/stock/stock-discrepancies-page'),
  'StockDiscrepanciesPage',
);
const DataUploadsPage = page(() => import('./pages/data/data-uploads-page'), 'DataUploadsPage');
const MatchingPage = page(() => import('./pages/data/matching-page'), 'MatchingPage');

/** «Звіти»: AppRouter guards them with the section reports.sales. */
export const reportsRoutes: RouteObject[] = [
  { path: 'reports/overview', element: <SalesOverviewPage /> },
  { path: 'reports/sales-by-month', element: <SalesByMonthPage /> },
  { path: 'reports/sales-deviations', element: <SalesDeviationsPage /> },
  { path: 'reports/buyer-flow', element: <BuyerFlowPage /> },
  { path: 'reports/abc', element: <SalesAbcPage /> },
  { path: 'reports/seasonality', element: <SeasonalityPage /> },
  { path: 'reports/buyer-suggestions', element: <BuyerSuggestionsPage /> },
  { path: 'reports/stock/summary', element: <StockSummaryPage /> },
  { path: 'reports/stock/slow', element: <StockSlowPage /> },
  { path: 'reports/stock/purchases', element: <StockPurchasesPage /> },
  { path: 'reports/stock/forecast', element: <StockForecastPage /> },
  { path: 'reports/stock/turnover', element: <StockTurnoverPage /> },
  { path: 'reports/stock/discrepancies', element: <StockDiscrepanciesPage /> },
  { path: 'reports/uploads', element: <DataUploadsPage /> },
  { path: 'reports/sales-uploads', element: <Navigate replace to="/reports/uploads" /> },
  { path: 'reports/matching', element: <MatchingPage /> },
  { path: 'reports/name-links', element: <NameLinksPage /> },
];
