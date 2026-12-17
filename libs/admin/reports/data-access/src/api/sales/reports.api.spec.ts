import { stubApiFetch } from '@admin/shared/api-client/testing';
import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { reportsApi } from './reports.api';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

const createStore = () =>
  configureStore({
    reducer: { [reportsApi.reducerPath]: reportsApi.reducer },
    middleware: (getDefault) => getDefault().concat(reportsApi.middleware),
  });

const deviations = {
  month: '2026-11-01',
  periodFrom: '2026-11-01',
  periodTo: '2026-11-30',
  isWholeMonth: true,
  comparedMonths: ['2026-10-01'],
  threshold: 40,
  measure: 'turnover',
  subject: 'buyers',
  base: 'usual',
  sagging: [],
  overNorm: [],
  rare: [],
  rareTotal: 0,
};

describe('reportsApi', () => {
  it('reads the month totals of the upload page', async () => {
    stubApiFetch([
      {
        month: '2026-11-01',
        periodFrom: '2026-11-01',
        periodTo: '2026-11-30',
        isWholeMonth: true,
        sourceName: 'Sale Kedr.xlsx',
        uploadedAt: '2026-12-17T10:00:00Z',
        lines: 11279,
        buyers: 480,
        quantity: 177723,
        dollars: 465139.5,
        namesWithoutCode: 4,
      },
    ]);

    const result = await createStore().dispatch(reportsApi.endpoints.getSalesMonths.initiate());

    expect(result.data?.[0]).toMatchObject({
      buyers: 480,
      quantity: 177723,
      dollars: 465139.5,
      namesWithoutCode: 4,
    });
  });

  it('asks for deviations of one month with the threshold, measure, subject and base', async () => {
    const calls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (request: Request) => {
        calls.push(new URL(request.url).search);
        return new Response(JSON.stringify(deviations), {
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const result = await createStore().dispatch(
      reportsApi.endpoints.getSalesDeviations.initiate({
        month: '2026-11-01',
        threshold: 40,
        measure: 'turnover',
        subject: 'buyers',
        base: 'usual',
      }),
    );

    expect(calls).toEqual([
      '?month=2026-11-01&threshold=40&measure=turnover&subject=buyers&base=usual',
    ]);
    expect(result.data?.measure).toBe('turnover');
  });

  it('links a name with one PUT', async () => {
    const requests = stubApiFetch({
      kind: 'buyer',
      nameKey: 'оріон тов',
      targetCode: '000001',
      targetName: 'ОРІОН ТОВ',
    });

    await createStore().dispatch(
      reportsApi.endpoints.linkName.initiate({
        kind: 'buyer',
        name: 'Оріон  ТОВ',
        targetCode: '000001',
      }),
    );

    expect(requests).toEqual([
      {
        method: 'PUT',
        path: '/api/admin/reports/sales/name-links',
        body: { kind: 'buyer', name: 'Оріон  ТОВ', targetCode: '000001' },
      },
    ]);
  });

  it('marks a buyer that 1C does not send with one PUT', async () => {
    const requests = stubApiFetch({ nameKey: 'чп сидоренко' });

    await createStore().dispatch(
      reportsApi.endpoints.markNameNotInAdmin.initiate({ name: 'ЧП Сидоренко' }),
    );

    expect(requests).toEqual([
      {
        method: 'PUT',
        path: '/api/admin/reports/sales/name-links/not-in-admin',
        body: { name: 'ЧП Сидоренко' },
      },
    ]);
  });
});
