import {
  useGetStockCodeLinksQuery,
  useLinkStockCodeMutation,
  useMarkNotProductMutation,
} from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';
import { useInsightPaging } from '../page-state/use-insight-paging';

import type { CodeLinkRow } from '@admin/reports/model';

/**
 * «Продажі без пари» of «Зіставлення» (spec admin/reports/003 R-37): the names, «Так, це він»,
 * «Інший…» and «Не товар». Each is a PUT of the name's state, the same answer on a repeat; one at
 * a time.
 */
export function useCodeLinks(skip = false) {
  const paging = useInsightPaging();
  const query = useGetStockCodeLinksQuery(
    { search: paging.delayedSearch, page: paging.page, pageSize: paging.pageSize },
    { skip },
  );
  const [link, linking] = useLinkStockCodeMutation();
  const [markNotProduct, marking] = useMarkNotProductMutation();
  const pending = linking.isLoading || marking.isLoading;
  const [other, setOther] = useState<CodeLinkRow | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const save = async (name: string, code: string) => {
    if (pending) return;
    setError(null);
    try {
      await link({ name, code }).unwrap();
      setOther(null);
      setNotice(`«${name}» рахується на код ${code}`);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Такого коду немає в русі товарів.'));
    }
  };

  const notProduct = async (name: string) => {
    if (pending) return;
    setError(null);
    try {
      await markNotProduct({ name }).unwrap();
      setNotice(`«${name}» — не товар, більше не шукає пари`);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Такої назви немає в продажах.'));
    }
  };

  return {
    ...paging,
    query,
    pending,
    confirm: (row: CodeLinkRow, code: string) => void save(row.name, code),
    notProduct: (row: CodeLinkRow) => void notProduct(row.name),
    other,
    openOther: (row: CodeLinkRow) => {
      setError(null);
      setOther(row);
    },
    closeOther: () => setOther(null),
    saveOther: (code: string) => (other ? void save(other.name, code) : undefined),
    error,
    notice,
    closeNotice: () => setNotice(null),
  };
}
