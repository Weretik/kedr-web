import { useGetSalesAbcQuery } from '@admin/reports/data-access';
import { abcClasses } from '@admin/reports/model';
import { useState } from 'react';

import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';
import { useReportPeriod } from '../page-state/use-report-period';

import type { ChartTarget } from '../../components/deviations/deviation-chart-panel';
import type { AbcRow, AbcSubject, SalesPeriod } from '@admin/reports/model';

const subjects: readonly AbcSubject[] = ['products', 'buyers'];

/**
 * «ABC і великі покупці» (spec R-21): the period (a year by default), «Товари | Покупці» and the
 * class in the address; the search, the page and the panel «Графік» of a row.
 */
export function useSalesAbc() {
  const report = useReportPeriod('year');
  const paging = useInsightPaging();
  const [subject, setSubject] = useAddressValue('subject', subjects, 'products');
  const [chosen, setChosen] = useAddressValue('class', abcClasses, 'A');
  const [target, setTarget] = useState<ChartTarget | null>(null);
  const period = report.period;
  const query = useGetSalesAbcQuery(
    {
      from: period?.from ?? '',
      to: period?.to ?? '',
      subject,
      class: chosen,
      search: paging.delayedSearch,
      page: paging.page,
      pageSize: paging.pageSize,
    },
    { skip: !period },
  );

  return {
    ...report,
    ...paging,
    setPeriod: paging.restart((value: SalesPeriod) => report.setPeriod(value)),
    subject,
    setSubject: paging.restart(setSubject),
    chosen,
    setChosen: paging.restart(setChosen),
    query,
    target,
    showChart: (row: AbcRow) => setTarget({ row, subject }),
    closeChart: () => setTarget(null),
  };
}
