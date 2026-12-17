import { maxDeviationThreshold, minDeviationThreshold } from '../entities/sales/sales-deviations';

/** The same range the backend validator accepts (GetSalesDeviationsQueryValidator). */
export function deviationThresholdIssue(value: number): string | null {
  if (!Number.isFinite(value)) return 'Вкажіть поріг у відсотках.';
  if (value < minDeviationThreshold || value > maxDeviationThreshold)
    return `Поріг — від ${minDeviationThreshold} до ${maxDeviationThreshold} %.`;
  return null;
}
