import { formatReportPeriod, formatSalesMonth } from '../texts/report-format';

import type { UploadedSalesMonth } from '../../entities/sales/sales-month';

/** «Грудень 2026 (01.12.2026 – 16.12.2026): замінено, рядків 120». */
export function describeUploadedMonth(month: UploadedSalesMonth): string {
  const period = formatReportPeriod(month.periodFrom, month.periodTo);
  const action = month.replaced ? 'замінено' : 'завантажено';
  return `${formatSalesMonth(month.month)} (${period}): ${action}, рядків ${month.lines}`;
}
