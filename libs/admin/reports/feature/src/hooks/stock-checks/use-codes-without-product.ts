import {
  useGetCodesWithoutProductQuery,
  useHideStockCodeMutation,
} from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';
import { useInsightPaging } from '../page-state/use-insight-paging';

import type { CodeWithoutProduct } from '@admin/reports/model';

/**
 * «Коди без товару» of «Зіставлення» (spec admin/reports/003 R-37): newest first, searchable;
 * «Не потрібен» hides a code with a PUT, the same answer on a repeat; one at a time.
 */
export function useCodesWithoutProduct(skip = false) {
  const paging = useInsightPaging();
  const query = useGetCodesWithoutProductQuery(
    { search: paging.delayedSearch, page: paging.page, pageSize: paging.pageSize },
    { skip },
  );
  const [hideCode, hiding] = useHideStockCodeMutation();
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const hide = async (code: string) => {
    if (hiding.isLoading) return;
    setError(null);
    try {
      await hideCode({ code }).unwrap();
      setNotice(`Код ${code} прибрано зі списку`);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Такого коду немає в русі товарів.'));
    }
  };

  return {
    ...paging,
    query,
    pending: hiding.isLoading,
    hide: (row: CodeWithoutProduct) => void hide(row.code),
    error,
    notice,
    closeNotice: () => setNotice(null),
  };
}
