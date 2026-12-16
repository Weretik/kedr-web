import { useGetSalesDeviationsQuery, useGetSalesMonthsQuery } from '@admin/reports/data-access';
import { defaultDeviationThreshold, deviationThresholdIssue } from '@admin/reports/model';
import { useState } from 'react';

import { useDelayedValue } from './use-delayed-value';

import type { DeviationMeasure } from '@admin/reports/model';

/** «Провисання та понаднормові продажі»: month (the newest by default), threshold and measure. */
export function useSalesDeviations() {
  const months = useGetSalesMonthsQuery();
  const [chosenMonth, setMonth] = useState('');
  const [threshold, setThreshold] = useState(String(defaultDeviationThreshold));
  const [measure, setMeasure] = useState<DeviationMeasure>('quantity');
  const delayedThreshold = useDelayedValue(threshold);

  const stored = months.data ?? [];
  const month = chosenMonth || stored[stored.length - 1]?.month || '';
  const thresholdIssue = deviationThresholdIssue(Number(threshold.replace(',', '.')));
  const value = Number(delayedThreshold.replace(',', '.'));
  const deviations = useGetSalesDeviationsQuery(
    { month, threshold: value, measure },
    { skip: !month || deviationThresholdIssue(value) !== null },
  );

  return {
    months: stored,
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    month,
    setMonth,
    threshold,
    setThreshold,
    thresholdIssue,
    measure,
    setMeasure,
    deviations,
  };
}
