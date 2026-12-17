import { formatSubjectCount } from '../insights/insight-text';
import { periodFor } from '../period/period-text';

import type { AbcClass, AbcSubject, SalesAbc } from '../../entities/insights/sales-abc';
import type { SalesPeriod } from '../../entities/insights/sales-period';

/** The class cards of «ABC і великі покупці» (concept 2-abc). */
export const abcClassLabels: Record<AbcClass, string> = {
  A: 'Головні',
  B: 'Середні',
  C: 'Майже без продажів',
};

/** «Клас A за 2026: 96 товарів»: the table title names its period (R-18). */
export function abcTableTitle(
  chosen: AbcClass,
  count: number,
  subject: AbcSubject,
  period: SalesPeriod,
): string {
  return `Клас ${chosen} ${periodFor(period)}: ${formatSubjectCount(count, subject)}`;
}

/** The rows of the table: the chosen class count, or every match while a search is typed. */
export function abcRowCount(report: SalesAbc, chosen: AbcClass, searching: boolean): number {
  if (searching) return report.total;
  return report.classes.find((item) => item.class === chosen)?.count ?? report.total;
}

/** «B → A» when the class changed against last year, otherwise nothing (less text). */
export function abcClassChange(current: AbcClass, lastYear: AbcClass | null): string | null {
  return lastYear && lastYear !== current ? `${lastYear} → ${current}` : null;
}

const shareFormat = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });

/** «6,8 %»: a share of the turnover. */
export function formatShare(value: number): string {
  return `${shareFormat.format(value)} %`;
}
