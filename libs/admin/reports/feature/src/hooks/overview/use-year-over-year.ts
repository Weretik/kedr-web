import { useGetSalesYearOverYearQuery } from '@admin/reports/data-access';
import { useState } from 'react';

import { useReportPeriod } from '../insights/use-report-period';
import { useDelayedValue } from '../sales/use-delayed-value';
import { pick, useReportParams } from '../sales/use-report-params';

import type { DeviationSubject, SalesPeriod, YearOverYearGroup } from '@admin/reports/model';

const groups: readonly YearOverYearGroup[] = ['growth', 'decline', 'new', 'all'];
const subjects: readonly DeviationSubject[] = ['products', 'buyers'];

/**
 * «Огляд» · «Рік до року» (R-19): the period (a year by default), the card (`group`) and
 * «Товари | Покупці» (`subject`) in the address; the search, the page and its size kept here.
 */
export function useYearOverYear() {
  const report = useReportPeriod('year');
  const params = useReportParams();
  const group = pick(params.value('group'), groups, 'growth');
  const subject = pick(params.value('subject'), subjects, 'products');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const delayedSearch = useDelayedValue(search);
  const period = report.period;

  const query = useGetSalesYearOverYearQuery(
    {
      from: period?.from ?? '',
      to: period?.to ?? '',
      subject,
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
    setGroup: restart((value: YearOverYearGroup) =>
      params.setValue('group', value === 'growth' ? '' : value),
    ),
    subject,
    setSubject: restart((value: DeviationSubject) =>
      params.setValue('subject', value === 'products' ? '' : value),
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
