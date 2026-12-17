import { useGetSalesDeviationsQuery, useGetSalesMonthsQuery } from '@admin/reports/data-access';
import {
  analysisMonths,
  chosenAnalysisMonth,
  defaultDeviationThreshold,
  deviationThresholdIssue,
} from '@admin/reports/model';
import { useState } from 'react';

import { useReportParams } from './use-report-params';
import { useDelayedValue } from '../page-state/use-delayed-value';

/**
 * «Провисання»: month (the newest whole one by default), base, threshold, measure and tab from the address;
 * products and buyers are two reports shown side by side (owner 2026-12-16, concept B columns).
 */
export function useSalesDeviations() {
  const months = useGetSalesMonthsQuery();
  const params = useReportParams();
  const [threshold, setThresholdText] = useState(
    params.threshold || String(defaultDeviationThreshold),
  );
  const delayedThreshold = useDelayedValue(threshold);

  // Whole months only: the running month is not analysed (owner 2026-12-17).
  const stored = analysisMonths(months.data ?? []);
  const month = chosenAnalysisMonth(params.month, stored);
  const thresholdIssue = deviationThresholdIssue(Number(threshold.replace(',', '.')));
  const value = Number(delayedThreshold.replace(',', '.'));
  const skip = !month || deviationThresholdIssue(value) !== null;
  const filter = { month, threshold: value, measure: params.measure, base: params.base };
  const products = useGetSalesDeviationsQuery({ ...filter, subject: 'products' }, { skip });
  const buyers = useGetSalesDeviationsQuery({ ...filter, subject: 'buyers' }, { skip });

  return {
    months: stored,
    monthsLoading: months.isLoading,
    monthsError: months.isError,
    refetchMonths: () => void months.refetch(),
    month,
    setMonth: params.setMonth,
    base: params.base,
    setBase: params.setBase,
    threshold,
    setThreshold: (text: string) => {
      setThresholdText(text);
      params.setThreshold(text === String(defaultDeviationThreshold) ? '' : text);
    },
    thresholdIssue,
    measure: params.measure,
    setMeasure: params.setMeasure,
    tab: params.tab,
    setTab: params.setTab,
    products,
    buyers,
  };
}
