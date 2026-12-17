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

const card = { count: 1, pieces: 2, dollars: 3 };
const page = { page: 1, pageSize: 50, total: 0 };

describe('stock api', () => {
  it('reads the movement months with in, out and end as the page names them', async () => {
    const calls = answer([
      {
        month: '2026-12-01',
        periodFrom: '2026-12-01',
        periodTo: '2026-12-17',
        isPartial: true,
        rows: 1171,
        codes: 1171,
        newCodes: 18,
        negativeRows: 1,
        negativeExamples: [{ code: '7', name: 'Ручка', start: 0, in: -2, out: 0, end: -2 }],
        skippedRows: 0,
        in: 89961,
        out: 90493,
        end: 136386,
        discrepancies: 3,
        startMismatches: null,
        sourceName: 'рух.xlsx',
        uploadedAt: '2026-12-17T10:00:00Z',
      },
    ]);

    const result = await createStore().dispatch(stockApi.endpoints.getStockMonths.initiate());

    expect(calls[0]?.url).toBe('/api/admin/reports/stock/months');
    expect(result.data?.[0]).toMatchObject({
      isPartial: true,
      incoming: 89961,
      outgoing: 90493,
      endStock: 136386,
      startMismatches: null,
    });
    expect(result.data?.[0]?.negativeExamples).toEqual([
      { code: '7', name: 'Ручка', incoming: -2, outgoing: 0 },
    ]);
  });

  it('asks «Залежі» with the mode and the months (SC-19)', async () => {
    const calls = answer({
      month: '2026-11-01',
      windowMonths: [],
      seriesMonths: [],
      cards: { noSales3: card, noSales6: card, noSales12: card, overYear: card },
      trend: [],
      usualDollars: 0,
      ...page,
      rows: [],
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
    expect(result.data?.noSales3).toEqual({ count: 1, quantity: 2, dollars: 3 });
  });

  it('reads the rows of the asked purchases kind while the other lists are null (SC-20)', async () => {
    const calls = answer({
      month: '2026-11-01',
      windowMonths: ['2025-12-01', '2026-11-01'],
      cards: { over: card, under: card, toOrder: card },
      ...page,
      total: 1,
      over: null,
      under: [
        {
          code: '19135',
          name: 'CLASS Ущільнювач',
          group: null,
          zeroMonths: ['2026-01-01'],
          ends: [0, null],
          average: 15,
          lost: 21,
          lostDollars: 382,
          keepMinimum: 15,
          median: 15,
        },
      ],
      toOrder: null,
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
    expect(result.data).toMatchObject({ kind: 'under', from: '2025-12-01' });
    expect(result.data?.kind === 'under' && result.data.items[0]).toMatchObject({
      lostQuantity: 21,
      endStocks: [0, null],
    });
  });

  it('reads every turnover group on one page', async () => {
    const calls = answer({
      month: '2026-11-01',
      windowMonths: [],
      store: { stockDollars: 1, salesPerMonth: 1, months: 1, days: 30 },
      slowGroups: { count: 2, stockDollars: 900 },
      slowest: null,
      ...page,
      groups: [],
    });

    const result = await createStore().dispatch(
      stockAnalysisApi.endpoints.getStockTurnover.initiate({ month: '2026-11-01' }),
    );

    expect(calls[0]?.url).toBe(
      '/api/admin/reports/stock/turnover?month=2026-11-01&page=1&pageSize=100',
    );
    expect(result.data?.longGroups).toEqual({ count: 2, dollars: 900 });
  });

  it('saves a code link with the name and the code (SC-24)', async () => {
    const calls = answer({ name: 'Завіса 100*75', nameKey: 'k', code: '26657', notProduct: false });

    await createStore().dispatch(
      stockMatchingApi.endpoints.linkStockCode.initiate({ name: 'Завіса 100*75', code: '26657' }),
    );

    expect(calls[0]).toMatchObject({ method: 'PUT', url: '/api/admin/reports/stock/code-links' });
    expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
      name: 'Завіса 100*75',
      code: '26657',
      notProduct: null,
    });
  });

  it('marks a sales name «Не товар» without a code', async () => {
    const calls = answer({ name: 'Доставка', nameKey: 'k', code: null, notProduct: true });

    const result = await createStore().dispatch(
      stockMatchingApi.endpoints.markNotProduct.initiate({ name: 'Доставка' }),
    );

    expect(result.error).toBeUndefined();
    expect(calls[0]).toMatchObject({ method: 'PUT', url: '/api/admin/reports/stock/code-links' });
    expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
      name: 'Доставка',
      code: null,
      notProduct: true,
    });
  });

  it('hides a code without product by its code', async () => {
    const calls = answer({ code: '27 339', hidden: true });

    const result = await createStore().dispatch(
      stockMatchingApi.endpoints.hideStockCode.initiate({ code: '27 339' }),
    );

    expect(result.error).toBeUndefined();
    expect(calls[0]).toMatchObject({
      method: 'PUT',
      url: '/api/admin/reports/stock/codes-without-product/27%20339',
    });
    expect(JSON.parse(calls[0]?.body ?? '')).toEqual({ hidden: true });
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
