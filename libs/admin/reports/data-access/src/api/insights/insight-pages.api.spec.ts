import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { buyerSuggestionsApi } from './use-buyer-suggestions-query';
import { salesAbcApi } from './use-sales-abc-query';
import { seasonalityApi } from './use-seasonality-query';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

const createStore = () =>
  configureStore({
    reducer: { [salesAbcApi.reducerPath]: salesAbcApi.reducer },
    middleware: (getDefault) => getDefault().concat(salesAbcApi.middleware),
  });

/** Answers every request with `body` and keeps the path with its query. */
const answerWith = (body: object, status = 200) => {
  const calls: string[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (request: Request) => {
      const url = new URL(request.url);
      calls.push(decodeURIComponent(`${url.pathname}${url.search}`));
      return new Response(JSON.stringify(body), {
        status,
        headers: {
          'Content-Type': status === 200 ? 'application/json' : 'application/problem+json',
        },
      });
    }),
  );
  return calls;
};

const abc = {
  from: '2026-01-01',
  to: '2026-11-01',
  subject: 'products',
  hasLastYear: true,
  turnover: 100,
  lastYearTurnover: 90,
  classes: [{ class: 'A', count: 1, turnover: 100, share: 100 }],
  pareto: [{ rank: 1, cumulativeShare: 100 }],
  concentration: null,
  items: [],
  page: 1,
  pageSize: 50,
  total: 0,
};

describe('insight page endpoints', () => {
  it('asks abc for the period, subject, class and page', async () => {
    const calls = answerWith(abc);

    const result = await createStore().dispatch(
      salesAbcApi.endpoints.getSalesAbc.initiate({
        from: '2026-01-01',
        to: '2026-11-01',
        subject: 'products',
        class: 'A',
        search: '',
        page: 1,
        pageSize: 50,
      }),
    );

    expect(calls).toEqual([
      '/api/admin/reports/sales/abc?from=2026-01-01&to=2026-11-01&subject=products&class=A&page=1&pageSize=50',
    ]);
    expect(result.data?.turnover).toBe(100);
  });

  it('asks seasonality for the seasonal products only', async () => {
    const calls = answerWith({
      enoughData: false,
      wholeMonths: 3,
      firstMonth: null,
      lastMonth: null,
      overall: [],
      soon: [],
      soonTotal: 0,
      items: [],
      page: 1,
      pageSize: 50,
      total: 0,
    });

    const result = await createStore().dispatch(
      seasonalityApi.endpoints.getSeasonality.initiate({
        onlySeasonal: true,
        search: '',
        page: 1,
        pageSize: 50,
      }),
    );

    expect(calls).toEqual([
      '/api/admin/reports/sales/seasonality?onlySeasonal=true&page=1&pageSize=50',
    ]);
    expect(result.data?.enoughData).toBe(false);
  });

  it('asks the suggestions of one buyer by its key', async () => {
    const calls = answerWith({ title: 'Not Found' }, 404);

    const result = await createStore().dispatch(
      buyerSuggestionsApi.endpoints.getBuyerSuggestions.initiate('оріон тов'),
    );

    expect(calls).toEqual(['/api/admin/reports/sales/buyer-suggestions?buyer=оріон тов']);
    expect(result.error).toMatchObject({ code: 'NotFound' });
  });
});
