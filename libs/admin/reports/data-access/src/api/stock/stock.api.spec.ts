import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { stockAnalysisApi } from './stock-analysis.api';
import { stockApi } from './stock-data.api';
import { stockMatchingApi } from './stock-matching.api';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

const createStore = () =>
  configureStore({
    reducer: { [stockApi.reducerPath]: stockApi.reducer },
    middleware: (getDefault) => getDefault().concat(stockApi.middleware),
  });

const answer = (body: unknown) => {
  const calls: { method: string; url: string; body: string }[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (request: Request) => {
      const url = new URL(request.url);
      calls.push({
        method: request.method,
        url: `${url.pathname}${url.search}`,
        body: request.method === 'PUT' ? await request.text() : '',
      });
      return new Response(JSON.stringify(body), {
        headers: { 'Content-Type': 'application/json' },
      });
    }),
  );
  return calls;
};

const amount = { count: 1, quantity: 2, dollars: 3 };
const page = { page: 1, pageSize: 50, total: 0, items: [] };

describe('stock api', () => {
  it('reads the movement months and fills the checks the backend may leave out', async () => {
    const calls = answer([
      {
        month: '2026-12-01',
        periodFrom: '2026-12-01',
        periodTo: '2026-12-17',
        isPartial: true,
        rows: 1171,
        codes: 1171,
        newCodes: 18,
        negativeRows: 14,
        skippedRows: 0,
        incoming: 89961,
        outgoing: 90493,
        endStock: 136386,
        discrepancies: 3,
      },
    ]);

    const result = await createStore().dispatch(stockApi.endpoints.getStockMonths.initiate());

    expect(calls[0]?.url).toBe('/api/admin/reports/stock/months');
    expect(result.data?.[0]).toMatchObject({ isPartial: true, startMismatches: 0 });
    expect(result.data?.[0]?.negativeExamples).toEqual([]);
  });

  it('asks «Залежі» with the mode and the months (SC-19)', async () => {
    const calls = answer({
      month: '2026-11-01',
      noSales3: amount,
      noSales6: amount,
      noSales12: amount,
      overYear: amount,
      trend: [],
      usualDollars: null,
      ...page,
    });

    const result = await createStore().dispatch(
      stockAnalysisApi.endpoints.getStockSlow.initiate({
        month: '2026-11-01',
        group: '',
        search: '',
        page: 1,
        pageSize: 50,
        mode: 'noSales',
        minMonths: '3',
      }),
    );

    expect(calls[0]?.url).toBe(
      '/api/admin/reports/stock/slow?month=2026-11-01&page=1&pageSize=50&mode=noSales&minMonths=3',
    );
    expect(result.data?.noSales3.dollars).toBe(3);
  });

  it('reads the rows of the asked purchases kind (SC-20)', async () => {
    const calls = answer({
      kind: 'under',
      month: '2026-11-01',
      from: '2026-01-01',
      over: amount,
      under: amount,
      toOrder: amount,
      page: 1,
      pageSize: 50,
      total: 1,
      items: [
        {
          code: '19135',
          name: 'CLASS Ущільнювач',
          group: null,
          zeroMonths: ['2026-01-01'],
          endStocks: [0, 5],
          average: 15,
          lostQuantity: 21,
          lostDollars: 382,
          keepMinimum: 15,
        },
      ],
    });

    const result = await createStore().dispatch(
      stockAnalysisApi.endpoints.getStockPurchases.initiate({
        month: '2026-11-01',
        group: '',
        search: '',
        page: 1,
        pageSize: 50,
        kind: 'under',
      }),
    );

    expect(calls[0]?.url).toContain('kind=under');
    expect(result.data?.kind === 'under' && result.data.items[0]?.lostQuantity).toBe(21);
  });

  it('saves a code link with the name and the code (SC-24)', async () => {
    const calls = answer(null);

    await createStore().dispatch(
      stockMatchingApi.endpoints.linkStockCode.initiate({ name: 'Завіса 100*75', code: '26657' }),
    );

    expect(calls[0]).toMatchObject({ method: 'PUT', url: '/api/admin/reports/stock/code-links' });
    expect(JSON.parse(calls[0]?.body ?? '')).toEqual({ name: 'Завіса 100*75', code: '26657' });
  });

  it('asks a product block by its code', async () => {
    const calls = answer({ code: '8311' });

    const result = await createStore().dispatch(
      stockApi.endpoints.getStockProduct.initiate({ code: '8311' }),
    );

    expect(calls[0]?.url).toBe('/api/admin/reports/stock/products/8311');
    // An answer of another shape is refused by the schema, not shown half-empty.
    expect(result.error).toBeDefined();
  });
});
