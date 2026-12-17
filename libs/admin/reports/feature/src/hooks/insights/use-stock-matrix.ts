import {
  useGetStockAbcQuery,
  useGetStockGroupsQuery,
  useGetStockMonthsQuery,
} from '@admin/reports/data-access';
import { abcClasses, readStockMonth, stabilities, stockMonthOptions } from '@admin/reports/model';
import { useMemo, useState } from 'react';

import { useAddressUpdate } from '../page-state/use-address-update';
import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';

import type { AbcClass, Stability } from '@admin/reports/model';

/**
 * «Товари: важливість × стабільність» of the ABC page (spec admin/reports/003 R-35): 24 months up
 * to the newest whole movement month; the cell (`class`, `cell`) in the address; the group and the
 * search restart the paging.
 */
export function useStockMatrix(skip = false) {
  const months = useGetStockMonthsQuery(undefined, { refetchOnMountOrArgChange: 60, skip });
  const groups = useGetStockGroupsQuery(undefined, { skip });
  const options = useMemo(() => stockMonthOptions(months.data ?? []), [months.data]);
  const month = options.length
    ? readStockMonth(null, options, new Date().toISOString().slice(0, 10))
    : null;
  const paging = useInsightPaging();
  const update = useAddressUpdate();
  const [abcClass] = useAddressValue<AbcClass>('class', abcClasses, 'A');
  const [stability] = useAddressValue<Stability>('cell', stabilities, 'even');
  const [product, setProduct] = useState<string | null>(null);
  const [group, setGroup] = useState('');
  const query = useGetStockAbcQuery(
    {
      month: month ?? '',
      group,
      search: paging.delayedSearch,
      page: paging.page,
      pageSize: paging.pageSize,
      class: abcClass,
      stability,
    },
    { skip: skip || !month },
  );

  return {
    ...paging,
    month,
    noMonths: !months.isLoading && !months.isError && options.length === 0,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    groups: groups.data ?? [],
    group,
    setGroup: paging.restart(setGroup),
    abcClass,
    stability,
    choose: paging.restart((cell: { abcClass: AbcClass; stability: Stability }) =>
      update({
        class: cell.abcClass === 'A' ? null : cell.abcClass,
        cell: cell.stability === 'even' ? null : cell.stability,
      }),
    ),
    query,
    product,
    openProduct: (code: string) => setProduct(code),
    closeProduct: () => setProduct(null),
  };
}
