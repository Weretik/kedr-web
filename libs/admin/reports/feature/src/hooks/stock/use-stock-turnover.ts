import { useGetStockTurnoverQuery } from '@admin/reports/data-access';

import { useStockMonth } from '../stock-data/use-stock-month';

/** «Оборотність» (spec admin/reports/003 R-32): the groups for the chosen month. */
export function useStockTurnover() {
  const stock = useStockMonth();
  const query = useGetStockTurnoverQuery({ month: stock.month ?? '' }, { skip: !stock.month });
  return { ...stock, query };
}
