import { useSearchParams } from 'react-router-dom';

import type { ComparisonBase, DeviationKind, DeviationMeasure } from '@admin/reports/model';

export const pick = <T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T => (allowed.includes(value as T) ? (value as T) : fallback);

/**
 * Month, year, base, measure, tab and threshold of the report pages kept in the address, so a
 * reload or a shared link opens the same view (UX review: filters in the URL).
 */
export function useReportParams() {
  const [params, setParams] = useSearchParams();
  const set = (name: string, value: string) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true },
    );

  return {
    /** Any other value of a page, such as `group` or `subject`; an empty value is removed. */
    value: (name: string) => params.get(name) ?? '',
    setValue: set,
    month: params.get('month') ?? '',
    year: params.get('year') ?? '',
    setYear: (value: string) => set('year', value),
    setMonth: (value: string) => set('month', value),
    base: pick<ComparisonBase>(params.get('base'), ['usual', 'lastYear'], 'usual'),
    setBase: (value: ComparisonBase) => set('base', value === 'usual' ? '' : value),
    measure: pick<DeviationMeasure>(params.get('measure'), ['turnover', 'quantity'], 'turnover'),
    setMeasure: (value: DeviationMeasure) => set('measure', value === 'turnover' ? '' : value),
    tab: pick<DeviationKind>(params.get('tab'), ['sagging', 'overNorm', 'rare'], 'sagging'),
    setTab: (value: DeviationKind) => set('tab', value === 'sagging' ? '' : value),
    threshold: params.get('threshold') ?? '',
    setThreshold: (value: string) => set('threshold', value),
  };
}
