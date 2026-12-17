import { useGetStockSummaryQuery } from '@admin/reports/data-access';

import { useStockMonth } from '../stock-data/use-stock-month';

/** «Склад: підсумок» (spec admin/reports/003 R-28): one answer for the chosen month. */
export function useStockSummary() {
  const stock = useStockMonth();
  const query = useGetStockSummaryQuery({ month: stock.month ?? '' }, { skip: !stock.month });
  return { ...stock, query };
}
