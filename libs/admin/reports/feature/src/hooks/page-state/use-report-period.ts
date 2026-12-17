import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { periodLink, periodParamNames, periodParams, readPeriod } from '@admin/reports/model';
import { useSearchParams } from 'react-router-dom';

import type { PeriodKind, SalesPeriod } from '@admin/reports/model';

/**
 * The period of a report page in the address (spec admin/reports/002 R-18): `period`, `year`,
 * `month`, `from`, `to`. Use it with `PeriodBar` from `@admin/reports/ui`:
 * `<PeriodBar months={view.months} period={view.period} onChange={view.setPeriod} />`, and
 * `view.link(path, extra)` for «Усі →» links that open another page for the same period.
 */
export function useReportPeriod(fallbackKind: PeriodKind = 'month') {
  const months = useGetSalesMonthsQuery();
  const [params, setParams] = useSearchParams();
  const stored = months.data ?? [];
  const period = readPeriod(params, stored, fallbackKind);

  const setPeriod = (next: SalesPeriod) =>
    setParams(
      (current) => {
        const address = new URLSearchParams(current);
        periodParamNames.forEach((name) => address.delete(name));
        Object.entries(periodParams(next)).forEach(([name, value]) => address.set(name, value));
        return address;
      },
      { replace: true },
    );

  return {
    months: stored,
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    noMonths: !months.isLoading && !months.isError && stored.length === 0,
    period,
    setPeriod,
    link: (path: string, extra: Record<string, string> = {}) =>
      period ? periodLink(path, period, extra) : path,
  };
}
