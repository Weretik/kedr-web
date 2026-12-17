import { useGetSalesMonthsQuery, useGetSalesOverviewQuery } from '@admin/reports/data-access';
import { chosenAnalysisMonth } from '@admin/reports/model';

import { useReportParams } from '../sales/use-report-params';

/** «Огляд»: the month (the newest whole one by default) and the base, both kept in the address. */
export function useSalesOverview() {
  const months = useGetSalesMonthsQuery();
  const params = useReportParams();
  // The picker lists every month, the running one marked «неповний»; it opens the newest whole one.
  const stored = months.data ?? [];
  const month = chosenAnalysisMonth(params.month, stored);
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
