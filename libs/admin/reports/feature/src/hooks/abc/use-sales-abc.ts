import { useGetSalesAbcQuery } from '@admin/reports/data-access';
import { abcClasses } from '@admin/reports/model';
import { useState } from 'react';

import { useAbcPeriod } from './use-abc-period';
import { chartTargetOf } from '../../model/chart-target';
import { useAddressValue } from '../insights/use-address-value';
import { useDelayedValue } from '../sales/use-delayed-value';

import type { ChartTarget } from '../../components/deviations/deviation-chart-panel';
import type { AbcRow, AbcSubject } from '@admin/reports/model';

const subjects: readonly AbcSubject[] = ['products', 'buyers'];

/**
 * «ABC і великі покупці» (spec R-21): period, «Товари | Покупці» and the class in the address; the
 * search, the page and the panel «Графік» of a row.
 */
export function useSalesAbc() {
  const time = useAbcPeriod();
  const [subject, setSubject] = useAddressValue('subject', subjects, 'products');
  const [chosen, setChosen] = useAddressValue('class', abcClasses, 'A');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(50);
  const [target, setTarget] = useState<ChartTarget | null>(null);
  const delayedSearch = useDelayedValue(search);
  const report = useGetSalesAbcQuery(
    {
      from: time.period?.from ?? '',
      to: time.period?.to ?? '',
      subject,
      class: chosen,
      search: delayedSearch,
      page,
      pageSize,
    },
    { skip: !time.period },
  );
  const restart =
    <T>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setPage(1);
    };

  return {
    time,
    subject,
    setSubject: restart(setSubject),
    chosen,
    setChosen: restart(setChosen),
    search,
    setSearch: restart(setSearch),
    page,
    setPage,
    pageSize,
    setPageSize: restart(setPageSize),
    report,
    target,
    showChart: (row: AbcRow) => setTarget(chartTargetOf(row, subject)),
    closeChart: () => setTarget(null),
  };
}
