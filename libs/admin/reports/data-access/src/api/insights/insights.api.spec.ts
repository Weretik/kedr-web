import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { buyerFlowApi } from './use-buyer-flow-query';
import { yearOverYearApi } from './use-year-over-year-query';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

const createStore = () =>
  configureStore({
    reducer: { [yearOverYearApi.reducerPath]: yearOverYearApi.reducer },
    middleware: (getDefault) => getDefault().concat(yearOverYearApi.middleware),
  });

const period = {
  from: '2026-01-01',
  to: '2026-11-01',
  baseFrom: '2025-01-01',
  baseTo: '2025-11-01',
  hasLastYear: true,
  runningUntil: null,
};

const answer = (body: unknown) => {
  const calls: string[] = [];
  vi.stubGlobal(
    'fetch',
    vi.fn(async (request: Request) => {
      const url = new URL(request.url);
      calls.push(`${url.pathname}${url.search}`);
      return new Response(JSON.stringify(body), {
        headers: { 'Content-Type': 'application/json' },
      });
    }),
  );
  return calls;
};

describe('insights api', () => {
  it('asks year over year with the period, the subject and the group, without an empty search', async () => {
    const group = { count: 0, difference: 0 };
    const calls = answer({
      period,
      subject: 'products',
      group: 'growth',
      turnover: { current: 10, base: 8, difference: 2, percent: 25 },
      summary: { growth: group, decline: group, new: group },
      topGrowth: [],
      topDecline: [],
      rows: [],
      page: 1,
      pageSize: 50,
      total: 0,
    });

    const result = await createStore().dispatch(
      yearOverYearApi.endpoints.getSalesYearOverYear.initiate({
        from: '2026-01-01',
        to: '2026-11-01',
        subject: 'products',
        group: 'growth',
        search: ' ',
        page: 1,
        pageSize: 50,
      }),
    );

    expect(calls).toEqual([
      '/api/admin/reports/sales/year-over-year?from=2026-01-01&to=2026-11-01&subject=products&group=growth&page=1&pageSize=50',
    ]);
    expect(result.data?.turnover.percent).toBe(25);
  });

  it('asks buyer flow with «втрачений, якщо не бере»', async () => {
    const group = { count: 1, turnover: 100, share: null };
    const calls = answer({
      period,
      lostAfter: 4,
      group: 'lost',
      periodTurnover: 1000,
      summary: { new: group, returned: group, lost: group, regular: { ...group, share: 78.5 } },
      months: [{ month: '2026-11-01', new: 1, lost: 2 }],
      rows: [],
      page: 1,
      pageSize: 25,
      total: 0,
    });

    const result = await createStore().dispatch(
      buyerFlowApi.endpoints.getSalesBuyerFlow.initiate({
        from: '2026-11-01',
        to: '2026-11-01',
        lostAfter: 4,
        group: 'lost',
        search: 'епіцентр',
        page: 2,
        pageSize: 25,
      }),
    );

    expect(calls).toEqual([
      `/api/admin/reports/sales/buyer-flow?from=2026-11-01&to=2026-11-01&lostAfter=4&group=lost&search=${encodeURIComponent('епіцентр')}&page=2&pageSize=25`,
    ]);
    expect(result.data?.summary.regular.share).toBe(78.5);
  });
});
