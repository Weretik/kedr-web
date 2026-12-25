import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

import { ReportSectionLayout } from './components/section/report-section-layout';
import { reportSections } from './model/report-sections';
import { reportsPaths } from './reports.paths';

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

const { data, sales, stock } = reportSections;

/**
 * «Звіти»: AppRouter guards them with the section reports.sales. The menu has three pages; every
 * report is a tab of one of them with its own address (spec admin/reports/003 R-38).
 */
export const reportsRoutes: RouteObject[] = [
  {
    element: <ReportSectionLayout section={sales} />,
    children: [
      { path: reportsPaths.overview, element: <SalesOverviewPage /> },
      { path: reportsPaths.salesByMonth, element: <SalesByMonthPage /> },
      { path: reportsPaths.deviations, element: <SalesDeviationsPage /> },
      { path: reportsPaths.buyerFlow, element: <BuyerFlowPage /> },
      { path: reportsPaths.abc, element: <SalesAbcPage /> },
      { path: reportsPaths.seasonality, element: <SeasonalityPage /> },
      { path: reportsPaths.buyerSuggestions, element: <BuyerSuggestionsPage /> },
    ],
  },
  {
    element: <ReportSectionLayout section={stock} />,
    children: [
      { path: reportsPaths.stockSummary, element: <StockSummaryPage /> },
      { path: reportsPaths.stockSlow, element: <StockSlowPage /> },
      { path: reportsPaths.stockPurchases, element: <StockPurchasesPage /> },
      { path: reportsPaths.stockForecast, element: <StockForecastPage /> },
      { path: reportsPaths.stockTurnover, element: <StockTurnoverPage /> },
      { path: reportsPaths.stockDiscrepancies, element: <StockDiscrepanciesPage /> },
    ],
  },
  {
    element: <ReportSectionLayout section={data} />,
    children: [
      { path: reportsPaths.uploads, element: <DataUploadsPage /> },
      { path: reportsPaths.matching, element: <MatchingPage /> },
      { path: reportsPaths.nameLinks, element: <NameLinksPage /> },
    ],
  },
  { path: 'reports/sales-uploads', element: <Navigate replace to={reportsPaths.uploads} /> },
];
