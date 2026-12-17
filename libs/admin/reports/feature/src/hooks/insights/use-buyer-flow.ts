import { useGetSalesBuyerFlowQuery } from '@admin/reports/data-access';
import { buyerFlowGroups, lostAfterLimits } from '@admin/reports/model';
import { useState } from 'react';

import { useReportPeriod } from './use-report-period';
import { useDelayedValue } from '../sales/use-delayed-value';
import { pick, useReportParams } from '../sales/use-report-params';

import type { BuyerFlowGroup, SalesPeriod } from '@admin/reports/model';

/** «2»…«12»: the months «Втрачений, якщо не бере» may take. */
export const lostAfterOptions = Array.from(
  { length: lostAfterLimits.max - lostAfterLimits.min + 1 },
  (_, index) => lostAfterLimits.min + index,
);

const readLostAfter = (value: string) => {
  const number = Number(value);
  return lostAfterOptions.includes(number) ? number : lostAfterLimits.fallback;
};

/**
 * «Нові й втрачені» (R-20): the period, the card (`group`, «Втрачені» by default) and
 * «Втрачений, якщо не бере» (`lostAfter`) in the address; the search and the page kept here.
 */
export function useBuyerFlow() {
  const report = useReportPeriod();
  const params = useReportParams();
  const group = pick<BuyerFlowGroup>(params.value('group'), buyerFlowGroups, 'lost');
  const lostAfter = readLostAfter(params.value('lostAfter'));
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const delayedSearch = useDelayedValue(search);
  const period = report.period;

  const query = useGetSalesBuyerFlowQuery(
    {
      from: period?.from ?? '',
      to: period?.to ?? '',
      lostAfter,
      group,
      search: delayedSearch,
      page,
      pageSize,
    },
    { skip: !period },
  );
  const restart =
    <T>(apply: (value: T) => void) =>
    (value: T) => {
      apply(value);
      setPage(1);
    };

  return {
    ...report,
    setPeriod: restart((value: SalesPeriod) => report.setPeriod(value)),
    group,
    setGroup: restart((value: BuyerFlowGroup) =>
      params.setValue('group', value === 'lost' ? '' : value),
    ),
    lostAfter,
    setLostAfter: restart((value: number) =>
      params.setValue('lostAfter', value === lostAfterLimits.fallback ? '' : String(value)),
    ),
    search,
    setSearch: restart(setSearch),
    page,
    setPage,
    pageSize,
    setPageSize: restart(setPageSize),
    query,
  };
}
