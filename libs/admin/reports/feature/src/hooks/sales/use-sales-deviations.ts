import { useGetSalesDeviationsQuery, useGetSalesMonthsQuery } from '@admin/reports/data-access';
import {
  chosenAnalysisMonth,
  oldestFirst,
  wholeMonthReport,
  defaultDeviationThreshold,
  deviationThresholdIssue,
} from '@admin/reports/model';
import { useMemo, useState } from 'react';

import { useReportParams } from './use-report-params';
import { useDelayedValue } from '../page-state/use-delayed-value';

/**
 * «Провисання»: month (the newest whole one by default), base, threshold, measure and tab from the address;
 * products and buyers are two reports shown side by side (owner 2026-12-16, concept B columns).
 */
export function useSalesDeviations() {
  const months = useGetSalesMonthsQuery(undefined, { refetchOnMountOrArgChange: 60 });
  const params = useReportParams();
  const [threshold, setThresholdText] = useState(
    params.threshold || String(defaultDeviationThreshold),
  );
  const delayedThreshold = useDelayedValue(threshold);

  // The picker lists every month, the running one marked «неповний»; it opens the newest whole one.
  const stored = useMemo(() => oldestFirst(months.data ?? []), [months.data]);
  const month = chosenAnalysisMonth(params.month, stored);
  const thresholdIssue = deviationThresholdIssue(Number(threshold.replace(',', '.')));
  const value = Number(delayedThreshold.replace(',', '.'));
  const skip = !month || deviationThresholdIssue(value) !== null;
  const filter = { month, threshold: value, measure: params.measure, base: params.base };
  const productsQuery = useGetSalesDeviationsQuery({ ...filter, subject: 'products' }, { skip });
  const buyersQuery = useGetSalesDeviationsQuery({ ...filter, subject: 'buyers' }, { skip });
  // A running month is shown in whole months, as the panel «Графік» (owner 2026-12-17).
  const productsData = useMemo(
    () => productsQuery.data && wholeMonthReport(productsQuery.data),
    [productsQuery.data],
  );
  const buyersData = useMemo(
    () => buyersQuery.data && wholeMonthReport(buyersQuery.data),
    [buyersQuery.data],
  );
  const products = { ...productsQuery, data: productsData };
  const buyers = { ...buyersQuery, data: buyersData };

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
