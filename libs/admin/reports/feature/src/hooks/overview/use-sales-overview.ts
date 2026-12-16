import { useGetSalesMonthsQuery, useGetSalesOverviewQuery } from '@admin/reports/data-access';
import { analysisMonths, chosenAnalysisMonth } from '@admin/reports/model';

import { useReportParams } from '../sales/use-report-params';

/** «Огляд»: the month (the newest whole one by default) and the base, both kept in the address. */
export function useSalesOverview() {
  const months = useGetSalesMonthsQuery();
  const params = useReportParams();
  // Whole months only: the running month is not analysed (owner 2026-12-17).
  const stored = analysisMonths(months.data ?? []);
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
