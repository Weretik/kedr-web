import { stubApiFetch } from '@admin/shared/api-client/testing';
import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { reportsApi } from './reports.api';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

// The upload form is checked through the serializer, as in the retail prices spec.
const forms = vi.hoisted(() => [] as FormData[]);
vi.mock('@admin/shared/api-client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@admin/shared/api-client')>();
  return {
    ...actual,
    formDataBody: (fields: Parameters<typeof actual.formDataBody>[0]) => {
      const form = actual.formDataBody(fields);
      forms.push(form.bodySerializer(form.body));
      return form;
    },
  };
});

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
  sagging: [],
  overNorm: [],
  rare: [],
  rareTotal: 0,
};

const uploaded = {
  months: [
    {
      month: '2026-12-01',
      periodFrom: '2026-12-01',
      periodTo: '2026-12-16',
      replaced: false,
      lines: 2,
    },
  ],
  lines: 2,
  buyers: 1,
  products: 2,
  unlinkedProducts: 0,
  unlinkedBuyers: 1,
  skippedRows: 0,
  skippedExamples: [],
};

describe('reportsApi', () => {
  it('sends the 1C file as a form field «file»', async () => {
    const requests: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (request: Request) => {
        requests.push(`${request.method} ${new URL(request.url).pathname}`);
        return new Response(JSON.stringify(uploaded), {
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );
    const file = new File(['xlsx'], 'Sale Kedr.xlsx');

    const result = await createStore().dispatch(
      reportsApi.endpoints.uploadSalesMonth.initiate(file),
    );

    expect(requests).toEqual(['POST /api/admin/reports/sales/months']);
    expect(forms[forms.length - 1]?.get('file')).toBe(file);
    expect(result.data?.unlinkedBuyers).toBe(1);
  });

  it('asks for deviations of one month with the threshold and measure', async () => {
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
      }),
    );

    expect(calls).toEqual(['?month=2026-11-01&threshold=40&measure=turnover']);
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
