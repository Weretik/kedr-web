import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const SalesOverviewPage = lazy(() =>
  import('./pages/sales/sales-overview-page').then((module) => ({
    default: module.SalesOverviewPage,
  })),
);
const SalesByMonthPage = lazy(() =>
  import('./pages/sales/sales-by-month-page').then((module) => ({
    default: module.SalesByMonthPage,
  })),
);
const SalesDeviationsPage = lazy(() =>
  import('./pages/sales/sales-deviations-page').then((module) => ({
    default: module.SalesDeviationsPage,
  })),
);
const SalesUploadsPage = lazy(() =>
  import('./pages/sales/sales-uploads-page').then((module) => ({
    default: module.SalesUploadsPage,
  })),
);
const NameLinksPage = lazy(() =>
  import('./pages/sales/name-links-page').then((module) => ({ default: module.NameLinksPage })),
);
// «Нові й втрачені» (spec admin/reports/002 R-20).
const BuyerFlowPage = lazy(() =>
  import('./pages/insights/buyer-flow-page').then((module) => ({ default: module.BuyerFlowPage })),
);

// Sales insights (spec 002 R-21…R-23): ABC, seasonality and what to offer a buyer.
const SalesAbcPage = lazy(() =>
  import('./pages/insights/sales-abc-page').then((module) => ({ default: module.SalesAbcPage })),
);
const SeasonalityPage = lazy(() =>
  import('./pages/insights/seasonality-page').then((module) => ({
    default: module.SeasonalityPage,
  })),
);
const BuyerSuggestionsPage = lazy(() =>
  import('./pages/insights/buyer-suggestions-page').then((module) => ({
    default: module.BuyerSuggestionsPage,
  })),
);
const insightRoutes: RouteObject[] = [
  { path: 'reports/abc', element: <SalesAbcPage /> },
  { path: 'reports/seasonality', element: <SeasonalityPage /> },
  { path: 'reports/buyer-suggestions', element: <BuyerSuggestionsPage /> },
];

/** «Звіти»: AppRouter guards them with the section reports.sales. */
export const reportsRoutes: RouteObject[] = [
  { path: 'reports/overview', element: <SalesOverviewPage /> },
  { path: 'reports/sales-by-month', element: <SalesByMonthPage /> },
  { path: 'reports/sales-deviations', element: <SalesDeviationsPage /> },
  { path: 'reports/buyer-flow', element: <BuyerFlowPage /> },
  { path: 'reports/sales-uploads', element: <SalesUploadsPage /> },
  { path: 'reports/name-links', element: <NameLinksPage /> },
  ...insightRoutes,
];
