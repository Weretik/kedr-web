import { useUploadSalesFileMutation } from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';

/** «Завантаження даних» → «Продажі»: the chosen file and its sending; the background task does the rest (R-13). */
export function useSalesUpload() {
  const [upload, uploading] = useUploadSalesFileMutation();
  const [file, setFile] = useState<File | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chooseFile = (next: File | null) => {
    setFile(next);
    setError(null);
    setAccepted(false);
  };

  const send = async () => {
    if (!file || uploading.isLoading) return;
    setError(null);
    setAccepted(false);
    try {
      await upload(file).unwrap();
      setAccepted(true);
      setFile(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Не вдалося завантажити файл.'));
    }
  };

  return { file, chooseFile, send, uploading: uploading.isLoading, accepted, error };
}
