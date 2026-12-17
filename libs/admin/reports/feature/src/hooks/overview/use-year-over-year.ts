import { useGetSalesYearOverYearQuery } from '@admin/reports/data-access';

import { useAddressValue } from '../page-state/use-address-value';
import { useInsightPaging } from '../page-state/use-insight-paging';
import { useReportPeriod } from '../page-state/use-report-period';

import type { DeviationSubject, SalesPeriod, YearOverYearGroup } from '@admin/reports/model';

const groups: readonly YearOverYearGroup[] = ['growth', 'decline', 'new', 'all'];
const subjects: readonly DeviationSubject[] = ['products', 'buyers'];

/**
 * «Огляд» · «Рік до року» (R-19): the period (a year by default), the card (`group`) and
 * «Товари | Покупці» (`subject`) in the address; the search, the page and its size kept here.
 */
export function useYearOverYear() {
  const report = useReportPeriod('year');
  const paging = useInsightPaging();
  const [group, setGroup] = useAddressValue('group', groups, 'growth');
  const [subject, setSubject] = useAddressValue('subject', subjects, 'products');
  const period = report.period;

  const query = useGetSalesYearOverYearQuery(
    {
      from: period?.from ?? '',
      to: period?.to ?? '',
      subject,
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
    subject,
    setSubject: paging.restart(setSubject),
    query,
  };
}
