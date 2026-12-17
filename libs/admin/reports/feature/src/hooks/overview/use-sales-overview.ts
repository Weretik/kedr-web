import { useGetSalesMonthsQuery, useGetSalesOverviewQuery } from '@admin/reports/data-access';
import { chosenAnalysisMonth, oldestFirst } from '@admin/reports/model';
import { useMemo } from 'react';

import { useReportParams } from '../sales/use-report-params';

/**
 * «Огляд»: the month (the newest whole one by default) kept in the address. The cards show «зазвичай»
 * and last year at once (owner 2026-12-17), so the growth and decline are always against «зазвичай».
 */
export function useSalesOverview() {
  const months = useGetSalesMonthsQuery(undefined, { refetchOnMountOrArgChange: 60 });
  const params = useReportParams();
  // The picker lists every month, the running one marked «неповний»; it opens the newest whole one.
  const stored = useMemo(() => oldestFirst(months.data ?? []), [months.data]);
  const month = chosenAnalysisMonth(params.month, stored);
  const overview = useGetSalesOverviewQuery({ month, base: 'usual' }, { skip: !month });

  return {
    months: stored,
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    month,
    setMonth: params.setMonth,
    overview,
  };
}
