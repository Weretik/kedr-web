import { useGetSalesMonthsQuery, useGetSalesOverviewQuery } from '@admin/reports/data-access';

import { useReportParams } from '../sales/use-report-params';

/** «Огляд»: the month (the newest by default) and the base, both kept in the address. */
export function useSalesOverview() {
  const months = useGetSalesMonthsQuery();
  const params = useReportParams();
  const stored = months.data ?? [];
  const month = params.month || stored[stored.length - 1]?.month || '';
  const overview = useGetSalesOverviewQuery({ month, base: params.base }, { skip: !month });

  return {
    months: stored,
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    month,
    setMonth: params.setMonth,
    base: params.base,
    setBase: params.setBase,
    overview,
  };
}
