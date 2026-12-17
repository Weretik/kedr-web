import type { SalesUpload } from '../../entities/sales/sales-upload';

/** The file still waits for the background task or is being read. */
export function isUploadPending(upload: Pick<SalesUpload, 'status'>): boolean {
  return upload.status === 'queued' || upload.status === 'processing';
}

/**
 * True when an upload that was waiting before is finished now, so the months and the reports
 * built from them have to be read again.
 */
export function uploadsFinishedSince(
  before: readonly Pick<SalesUpload, 'id' | 'status'>[],
  after: readonly Pick<SalesUpload, 'id' | 'status'>[],
): boolean {
  const waiting = new Set(before.filter(isUploadPending).map((upload) => upload.id));
  return after.some((upload) => waiting.has(upload.id) && !isUploadPending(upload));
}

/** Short status for the list: only a waiting file and a refused one need words. */
export function describeUploadStatus(upload: SalesUpload): string {
  switch (upload.status) {
    case 'queued':
      return 'У черзі';
    case 'processing':
      return 'Обробляється';
    case 'failed':
      return upload.error ?? 'Помилка';
    case 'done': {
      const result = upload.result;
      return result ? `Місяців: ${result.months.length}, рядків: ${result.lines}` : '';
    }
  }
}
