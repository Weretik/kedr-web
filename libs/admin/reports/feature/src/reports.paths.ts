/** Addresses of the «Звіти» menu block. */
export const reportsPaths = {
  overview: '/reports/overview',
  salesByMonth: '/reports/sales-by-month',
  deviations: '/reports/sales-deviations',
  buyerFlow: '/reports/buyer-flow',
  abc: '/reports/abc',
  seasonality: '/reports/seasonality',
  buyerSuggestions: '/reports/buyer-suggestions',
  // «Склад» (spec admin/reports/003 R-25).
  stockSummary: '/reports/stock/summary',
  stockSlow: '/reports/stock/slow',
  stockPurchases: '/reports/stock/purchases',
  stockForecast: '/reports/stock/forecast',
  stockTurnover: '/reports/stock/turnover',
  stockDiscrepancies: '/reports/stock/discrepancies',
  // «Дані»: the old /reports/sales-uploads opens «Завантаження даних».
  uploads: '/reports/uploads',
  matching: '/reports/matching',
  nameLinks: '/reports/name-links',
} as const;
