import { lazy } from 'react';

import type { RouteObject } from 'react-router-dom';

const SalesByMonthPage = lazy(() =>
  import('./pages/sales-by-month-page').then((module) => ({ default: module.SalesByMonthPage })),
);
const SalesDeviationsPage = lazy(() =>
  import('./pages/sales-deviations-page').then((module) => ({
    default: module.SalesDeviationsPage,
  })),
);
const SalesUploadsPage = lazy(() =>
  import('./pages/sales-uploads-page').then((module) => ({ default: module.SalesUploadsPage })),
);
const NameLinksPage = lazy(() =>
  import('./pages/name-links-page').then((module) => ({ default: module.NameLinksPage })),
);

/** «Звіти»: Admin only, as the backend policy RequireAdminRole; AppRouter wraps them in RequireRole. */
export const reportsRoutes: RouteObject[] = [
  { path: 'reports/sales-by-month', element: <SalesByMonthPage /> },
  { path: 'reports/sales-deviations', element: <SalesDeviationsPage /> },
  { path: 'reports/sales-uploads', element: <SalesUploadsPage /> },
  { path: 'reports/name-links', element: <NameLinksPage /> },
];
