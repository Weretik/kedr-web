import { useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { useSearchParams } from 'react-router-dom';

import { abcPeriod, abcPeriodLabel, storedYearsOf } from '../../model/abc-period';

const keys = ['period', 'year', 'month', 'from', 'to'] as const;

/**
 * The period of «ABC» from the address (`period`, `year`, `month`, `from`, `to`), January to the
 * newest whole month by default.
 * TODO(merge): use PeriodBar — replace this hook with the shared period model and its bar.
 */
export function useAbcPeriod() {
  const months = useGetSalesMonthsQuery();
  const [params, setParams] = useSearchParams();
  const stored = months.data ?? [];
  const read = Object.fromEntries(keys.map((key) => [key, params.get(key) ?? ''])) as Record<
    (typeof keys)[number],
    string
  >;
  const period = abcPeriod(read, stored);

  return {
    period,
    label: period ? abcPeriodLabel(period) : '',
    years: storedYearsOf(stored),
    /** «За рік»: January to the newest whole month of that year. */
    setYear: (year: number) => {
      const next = abcPeriod(
        { ...read, period: 'year', year: String(year), from: '', to: '' },
        stored,
      );
      if (!next) return;
      setParams(
        (current) => {
          const values = new URLSearchParams(current);
          values.delete('month');
          values.set('period', 'year');
          values.set('year', String(year));
          values.set('from', next.from);
          values.set('to', next.to);
          return values;
        },
        { replace: true },
      );
    },
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    noMonths: !months.isLoading && !months.isError && stored.length === 0,
    refetchMonths: () => void months.refetch(),
  };
}
