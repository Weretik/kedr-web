import { useGetStockDiscrepanciesQuery } from '@admin/reports/data-access';
import { discrepancyDirections } from '@admin/reports/model';

import { useAddressValue } from '../page-state/use-address-value';
import { useStockList } from '../stock-data/use-stock-list';

import type { DiscrepancyDirection } from '@admin/reports/model';

/** «Розбіжності» (spec admin/reports/003 R-33): January to the chosen month, `direction` in the address. */
export function useStockDiscrepancies() {
  const list = useStockList();
  const [direction, setDirection] = useAddressValue<DiscrepancyDirection>(
    'direction',
    discrepancyDirections,
    'more',
  );
  const query = useGetStockDiscrepanciesQuery({ ...list.filter, direction }, { skip: list.skip });
  return { ...list, direction, setDirection: list.restart(setDirection), query };
}
