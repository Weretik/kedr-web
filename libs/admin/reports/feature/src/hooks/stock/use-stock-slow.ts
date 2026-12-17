import { useGetStockSlowQuery } from '@admin/reports/data-access';
import { slowMinMonths, slowModes } from '@admin/reports/model';

import { useAddressUpdate } from '../page-state/use-address-update';
import { useAddressValue } from '../page-state/use-address-value';
import { useStockList } from '../stock-data/use-stock-list';

import type { SlowMinMonths, SlowMode } from '@admin/reports/model';

/** «Залежі» (spec admin/reports/003 R-29): the card (`mode`, `minMonths`) lives in the address. */
export function useStockSlow() {
  const list = useStockList();
  const update = useAddressUpdate();
  const [mode] = useAddressValue<SlowMode>('mode', slowModes, 'noSales');
  const [minMonths] = useAddressValue<SlowMinMonths>('minMonths', slowMinMonths, '3');
  const query = useGetStockSlowQuery({ ...list.filter, mode, minMonths }, { skip: list.skip });

  return {
    ...list,
    mode,
    minMonths,
    choose: list.restart((value: { mode: SlowMode; minMonths: SlowMinMonths }) =>
      update({
        mode: value.mode === 'noSales' ? null : value.mode,
        minMonths: value.mode === 'overYear' || value.minMonths === '3' ? null : value.minMonths,
      }),
    ),
    query,
  };
}
