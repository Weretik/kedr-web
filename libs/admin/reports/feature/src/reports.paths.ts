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

/** Where the cards and checks of «Завантаження даних» lead (spec admin/reports/003 R-36). */
export const uploadLinks = {
  matching: reportsPaths.matching,
  codes: `${reportsPaths.matching}?list=codes`,
  discrepancies: reportsPaths.stockDiscrepancies,
  nameLinks: reportsPaths.nameLinks,
} as const;
