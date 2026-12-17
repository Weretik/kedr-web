import { useGetStockPurchasesQuery } from '@admin/reports/data-access';
import { purchaseKinds } from '@admin/reports/model';

import { useAddressValue } from '../page-state/use-address-value';
import { useStockList } from '../stock-data/use-stock-list';

import type { PurchaseKind } from '@admin/reports/model';

/** «Закупки» (spec admin/reports/003 R-30): «Перекупили | Не докупили | Під замовлення» as `kind`. */
export function useStockPurchases() {
  const list = useStockList();
  const [kind, setKind] = useAddressValue<PurchaseKind>('kind', purchaseKinds, 'over');
  const query = useGetStockPurchasesQuery({ ...list.filter, kind }, { skip: list.skip });
  return { ...list, kind, setKind: list.restart(setKind), query };
}
