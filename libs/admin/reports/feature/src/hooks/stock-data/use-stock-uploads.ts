import {
  useGetStockMonthsQuery,
  useGetStockUploadsQuery,
  useUploadStockFileMutation,
} from '@admin/reports/data-access';
import { isUploadPending, salesUploadRefreshMs } from '@admin/reports/model';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';

/**
 * «Рух товарів» of «Завантаження даних» (spec admin/reports/003 R-36): the chosen file and its
 * sending with a pending lock, the newest file polled every 15 s while it waits, the stored months.
 */
export function useStockUploads() {
  const months = useGetStockMonthsQuery();
  const uploads = useGetStockUploadsQuery();
  const pending = (uploads.data ?? []).some(isUploadPending);
  useGetStockUploadsQuery(undefined, { pollingInterval: salesUploadRefreshMs, skip: !pending });
  const [upload, uploading] = useUploadStockFileMutation();
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const chooseFile = (next: File | null) => {
    setFile(next);
    setError(null);
  };

  const send = async () => {
    if (!file || uploading.isLoading) return;
    setError(null);
    try {
      await upload(file).unwrap();
      setFile(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Не вдалося завантажити файл.'));
    }
  };

  return {
    file,
    chooseFile,
    send,
    uploading: uploading.isLoading,
    error,
    newest: uploads.data?.[0] ?? null,
    months: [...(months.data ?? [])].sort((a, b) => a.month.localeCompare(b.month)),
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    monthsLoading: months.isLoading,
  };
}
