import { useGetSalesUploadsQuery } from '@admin/reports/data-access';
import { isUploadPending, salesUploadRefreshMs } from '@admin/reports/model';

/**
 * The last uploaded files. While one waits or is being read, a second subscription asks again
 * every 15 s; it is skipped once every file is finished, so an idle page sends nothing.
 */
export function useSalesUploads() {
  const uploads = useGetSalesUploadsQuery();
  const pending = (uploads.data ?? []).some(isUploadPending);
  useGetSalesUploadsQuery(undefined, { pollingInterval: salesUploadRefreshMs, skip: !pending });

  const newest = uploads.data?.[0] ?? null;
  return {
    uploads: uploads.data,
    isError: uploads.isError,
    refetch: uploads.refetch,
    pending,
    newest,
  };
}
