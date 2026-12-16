import {
  useCreateUploadKeyMutation,
  useGetUploadKeyQuery,
  useRevokeUploadKeyMutation,
} from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';

/** The upload script's key: its state, a new key shown once, and revoking (spec reports/001 R-12). */
export function useUploadKey() {
  const state = useGetUploadKeyQuery();
  const [create, creating] = useCreateUploadKeyMutation();
  const [revoke, revoking] = useRevokeUploadKeyMutation();
  const [createdKey, setCreatedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const busy = creating.isLoading || revoking.isLoading;

  const run = async (action: () => Promise<void>) => {
    if (busy) return;
    setError(null);
    try {
      await action();
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Не вдалося змінити ключ. Спробуйте ще раз.'));
    }
  };

  return {
    state: state.data ?? null,
    loadError: state.isError,
    refetch: () => void state.refetch(),
    createdKey,
    busy,
    error,
    create: () => void run(async () => setCreatedKey((await create().unwrap()).key)),
    revoke: () =>
      void run(async () => {
        await revoke().unwrap();
        setCreatedKey(null);
      }),
  };
}
