import { useGetStockForecastQuery } from '@admin/reports/data-access';
import { monthOfAfter } from '@admin/reports/model';

import { useStockList } from '../stock-data/use-stock-list';

/**
 * «Що закупити» (spec admin/reports/003 R-31): the chosen month is the stock the page starts from;
 * the API takes the month to buy for, the one after it.
 */
export function useStockForecast() {
  const list = useStockList();
  const query = useGetStockForecastQuery(
    { ...list.filter, month: list.skip ? '' : monthOfAfter(list.filter.month) },
    { skip: list.skip },
  );
  return { ...list, query };
}
