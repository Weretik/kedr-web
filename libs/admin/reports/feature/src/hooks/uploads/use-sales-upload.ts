import { useUploadSalesMonthMutation } from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';

import type { SalesUploadResult } from '@admin/reports/model';

/** «Завантаження продажів»: the chosen file, the upload, its result or error. */
export function useSalesUpload() {
  const [upload, uploading] = useUploadSalesMonthMutation();
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<SalesUploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const chooseFile = (next: File | null) => {
    setFile(next);
    setError(null);
  };

  const send = async () => {
    if (!file || uploading.isLoading) return;
    setError(null);
    setResult(null);
    try {
      setResult(await upload(file).unwrap());
      setFile(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Не вдалося завантажити файл.'));
    }
  };

  return { file, chooseFile, send, uploading: uploading.isLoading, result, error };
}
