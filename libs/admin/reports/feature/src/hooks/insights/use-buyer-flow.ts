import { useGetSalesBuyerFlowQuery } from '@admin/reports/data-access';
import { buyerFlowGroups, lostAfterLimits } from '@admin/reports/model';

import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';
import { useReportPeriod } from '../page-state/use-report-period';

import type { SalesPeriod } from '@admin/reports/model';

/** «2»…«12»: the months «Втрачений, якщо не бере» may take. */
export const lostAfterOptions = Array.from(
  { length: lostAfterLimits.max - lostAfterLimits.min + 1 },
  (_, index) => lostAfterLimits.min + index,
);
const lostAfterValues = lostAfterOptions.map(String);

/**
 * «Нові й втрачені» (R-20): the period, the card (`group`, «Втрачені» by default) and
 * «Втрачений, якщо не бере» (`lostAfter`) in the address; the search and the page kept here.
 */
export function useBuyerFlow() {
  const report = useReportPeriod();
  const paging = useInsightPaging();
  const [group, setGroup] = useAddressValue('group', buyerFlowGroups, 'lost');
  const [lostAfter, setLostAfter] = useAddressValue(
    'lostAfter',
    lostAfterValues,
    String(lostAfterLimits.fallback),
  );
  const period = report.period;

  const query = useGetSalesBuyerFlowQuery(
    {
      from: period?.from ?? '',
      to: period?.to ?? '',
      lostAfter: Number(lostAfter),
      group,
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
    group,
    setGroup: paging.restart(setGroup),
    lostAfter: Number(lostAfter),
    setLostAfter: paging.restart((value: number) => setLostAfter(String(value))),
    query,
  };
}
