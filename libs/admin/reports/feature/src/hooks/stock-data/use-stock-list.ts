import { useState } from 'react';

import { useStockMonth } from './use-stock-month';
import { useInsightPaging } from '../page-state/use-insight-paging';

/**
 * The month, the group, the search and the page of a «Склад» list (spec R-26), plus the product
 * whose «Склад» panel is open. A new filter opens the first page again.
 */
export function useStockList() {
  const stock = useStockMonth();
  const paging = useInsightPaging();
  const [group, setGroup] = useState('');
  const [product, setProduct] = useState<string | null>(null);

  return {
    ...stock,
    ...paging,
    setMonth: paging.restart(stock.setMonth),
    group,
    setGroup: paging.restart(setGroup),
    product,
    openProduct: (code: string) => setProduct(code),
    closeProduct: () => setProduct(null),
    /** Ask the API only once the month is known. */
    skip: !stock.month,
    filter: {
      month: stock.month ?? '',
      group,
      search: paging.delayedSearch,
      page: paging.page,
      pageSize: paging.pageSize,
    },
  };
}
