import { describe, expect, it } from 'vitest';

import { isUploadPending, uploadsFinishedSince } from './upload-status';

import type { SalesUpload } from '../../entities/sales/sales-upload';

const upload = (patch: Partial<SalesUpload>): SalesUpload => ({
  id: 'a',
  fileName: 'Sale Kedr.xlsx',
  size: 1024,
  status: 'queued',
  receivedAt: '2026-12-16T18:00:00Z',
  finishedAt: null,
  error: null,
  result: null,
  ...patch,
});

describe('isUploadPending', () => {
  it('is true while the file waits or is being read', () => {
    expect(isUploadPending({ status: 'queued' })).toBe(true);
    expect(isUploadPending({ status: 'processing' })).toBe(true);
    expect(isUploadPending({ status: 'done' })).toBe(false);
    expect(isUploadPending({ status: 'failed' })).toBe(false);
  });
});

describe('uploadsFinishedSince', () => {
  it('sees a file that was waiting and is finished now', () => {
    const before = [upload({ id: 'a', status: 'processing' }), upload({ id: 'b', status: 'done' })];
    expect(uploadsFinishedSince(before, [upload({ id: 'a', status: 'done' })])).toBe(true);
    expect(uploadsFinishedSince(before, [upload({ id: 'a', status: 'failed' })])).toBe(true);
  });

  it('ignores files that are still waiting, new ones and ones finished earlier', () => {
    const before = [upload({ id: 'a', status: 'queued' }), upload({ id: 'b', status: 'done' })];
    const after = [
      upload({ id: 'c', status: 'done' }),
      upload({ id: 'a', status: 'processing' }),
      upload({ id: 'b', status: 'done' }),
    ];
    expect(uploadsFinishedSince(before, after)).toBe(false);
    expect(uploadsFinishedSince([], after)).toBe(false);
  });
});
