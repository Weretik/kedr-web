import { stubApiFetch } from '@admin/shared/api-client/testing';
import { configureStore } from '@reduxjs/toolkit';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { uploadKeyApi } from './upload-key.api';

vi.mock('@admin/shared/config', async () => ({
  appConfig: (await import('@admin/shared/api-client/testing')).testApiConfig,
}));

afterEach(() => vi.unstubAllGlobals());

const createStore = () =>
  configureStore({
    reducer: { [uploadKeyApi.reducerPath]: uploadKeyApi.reducer },
    middleware: (getDefault) => getDefault().concat(uploadKeyApi.middleware),
  });

describe('uploadKeyApi', () => {
  it('makes a key with one POST and returns it once', async () => {
    const requests = stubApiFetch({
      key: 'kedr_rep_AbCdEfGh',
      prefix: 'kedr_rep_AbCd',
      createdAt: '2026-12-16T15:00:00Z',
    });

    const result = await createStore().dispatch(uploadKeyApi.endpoints.createUploadKey.initiate());

    expect(requests[0]).toMatchObject({ method: 'POST', path: '/api/admin/reports/upload-key' });
    expect(result.data?.key).toBe('kedr_rep_AbCdEfGh');
  });

  it('revokes with one DELETE', async () => {
    const requests = stubApiFetch({});

    await createStore().dispatch(uploadKeyApi.endpoints.revokeUploadKey.initiate());

    expect(requests[0]).toMatchObject({ method: 'DELETE', path: '/api/admin/reports/upload-key' });
  });
});
