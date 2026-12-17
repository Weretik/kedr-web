import type { ChartTarget } from '../components/deviations/deviation-chart-panel';
import type { DeviationRow, DeviationSubject } from '@admin/reports/model';


interface NamedRow {
  key: string;
  name: string;
  code: string | null;
}

/** The panel «Графік» needs only the key and the name; the numbers come from its own request. */
export function chartTargetOf(row: NamedRow, subject: DeviationSubject): ChartTarget {
  const deviation: DeviationRow = {
    key: row.key,
    name: row.name,
    code: row.code,
    currency: 'USD',
    usual: 0,
    current: 0,
    difference: 0,
    differencePercent: null,
    monthsSold: 0,
  };
  return { row: deviation, subject };
}
