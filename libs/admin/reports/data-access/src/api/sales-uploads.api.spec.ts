import { stubApiFetch } from '@admin/shared/api-client/testing';
import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { salesUploadsApi } from './sales-uploads.api';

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
    reducer: { [salesUploadsApi.reducerPath]: salesUploadsApi.reducer },
    middleware: (getDefault) => getDefault().concat(salesUploadsApi.middleware),
  });

const queued = {
  id: '019b2c51-0000-7000-8000-000000000001',
  fileName: 'Sale Kedr.xlsx',
  size: 2_400_000,
  source: 'admin',
  status: 'queued',
  attempts: 0,
  receivedAt: '2026-12-16T18:00:00Z',
  startedAt: null,
  finishedAt: null,
  error: null,
  result: null,
};

describe('salesUploadsApi', () => {
  it('sends the file in one POST and gets the upload «в черзі»', async () => {
    // A form body is not JSON, so this stub records only the method and the path.
    const requests: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (request: Request) => {
        requests.push(`${request.method} ${new URL(request.url).pathname}`);
        return new Response(JSON.stringify(queued), {
          status: 202,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );
    const file = new File(['xlsx'], 'Sale Kedr.xlsx');

    const result = await createStore().dispatch(
      salesUploadsApi.endpoints.uploadSalesFile.initiate(file),
    );

    expect(requests).toEqual(['POST /api/admin/reports/sales/months']);
    expect(forms[forms.length - 1]?.get('file')).toBe(file);
    expect(result.data?.status).toBe('queued');
    expect(result.data?.result).toBeNull();
  });

  it('reads the last uploads with their status and result', async () => {
    const requests = stubApiFetch([
      {
        ...queued,
        status: 'done',
        finishedAt: '2026-12-16T18:01:00Z',
        result: {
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
        },
      },
    ]);

    const result = await createStore().dispatch(
      salesUploadsApi.endpoints.getSalesUploads.initiate(),
    );

    expect(requests[0]).toMatchObject({ method: 'GET', path: '/api/admin/reports/sales/uploads' });
    expect(result.data?.[0]?.result?.unlinkedBuyers).toBe(1);
  });
});
