import type { StockMonth, StockSummary } from '@admin/reports/model';

/** A stored movement month for page specs; the running month is December 2026. */
export const stockMonth = (month: string, isPartial = false): StockMonth => ({
  month,
  periodFrom: month,
  periodTo: `${month.slice(0, 8)}28`,
  isPartial,
  rows: 1100,
  codes: 1100,
  newCodes: 0,
  negativeRows: 0,
  skippedRows: 0,
  incoming: 9000,
  outgoing: 8000,
  endStock: 120_000,
  discrepancies: 0,
  startMismatches: 0,
  negativeExamples: [],
});

/** The months the API lists, newest first: November 2025, 2026 up to a running December. */
export const stockMonths: StockMonth[] = [
  stockMonth('2026-12-01', true),
  stockMonth('2026-11-01'),
  stockMonth('2026-10-01'),
  stockMonth('2025-11-01'),
];

/** The answer of a list query the page did not skip. */
export const answer = <T>(data: T) => ({
  data,
  isError: false,
  isFetching: false,
  isLoading: false,
  refetch: () => undefined,
});

export const amount = (count: number) => ({ count, quantity: count * 10, dollars: count * 100 });

export const stockSummary = (month: string): StockSummary => ({
  month,
  from: '2025-12-01',
  stock: { quantity: 120_000, dollars: 335_000, change: 0.08, changeFromFirst: 0.4 },
  slow: { count: 12, dollars: 1200, change: 0.1, highestOfWindow: false },
  lost: amount(5),
  overbought: amount(7),
  series: [
    { month: '2026-10-01', stockDollars: 310_000, salesDollars: 492_000 },
    { month, stockDollars: 335_000, salesDollars: 465_000 },
  ],
  storeCoverMonths: 0.7,
  groups: [{ group: 'KEDR Циліндри GWK', coverMonths: 20.3, stockDollars: 18_419 }],
  actions: [
    {
      kind: 'slowGroup',
      count: 7,
      pieces: null,
      dollars: 35_087,
      example: 'KEDR Циліндри GWK',
      month: null,
      monthsOfCover: 20.3,
    },
  ],
  top: { slow: [], overbought: [], underbought: [], discrepancies: [] },
});
