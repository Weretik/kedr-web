import { DeviationTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Typography } from '@mui/material';

import { reportErrorMessage } from '../../errors/report-error-message';

import type {
  DeviationKind,
  DeviationMeasure,
  DeviationRow,
  DeviationSubject,
  SalesDeviations,
} from '@admin/reports/model';

export interface DeviationReportState {
  data?: SalesDeviations;
  error?: unknown;
  isError: boolean;
  isFetching: boolean;
  refetch: () => unknown;
}

interface DeviationColumnProps {
  subject: DeviationSubject;
  report: DeviationReportState;
  tab: DeviationKind;
  measure: DeviationMeasure;
  onShowChart: (row: DeviationRow, subject: DeviationSubject) => void;
}

const titles: Record<DeviationSubject, string> = { products: 'Товари', buyers: 'Покупці' };
const empty: Record<DeviationKind, string> = {
  sagging: 'Провисань немає.',
  overNorm: 'Понаднорми немає.',
  rare: 'Рідкісних немає.',
};

/** «Товари» or «Покупці»: the chosen tab of one report as a compact table. */
export function DeviationColumn({
  measure,
  onShowChart,
  report,
  subject,
  tab,
}: DeviationColumnProps) {
  const rows = report.data?.[tab] ?? [];
  const total = tab === 'rare' ? (report.data?.rareTotal ?? 0) : rows.length;

  return (
    <SectionCard title={report.data ? `${titles[subject]}: ${total}` : titles[subject]}>
      {report.isError ? (
        <Alert
          action={<Button onClick={() => report.refetch()}>Повторити</Button>}
          severity="error"
        >
          {reportErrorMessage(report.error, 'Немає з чим порівняти: завантажте минулий рік.')}
        </Alert>
      ) : !report.data ? (
        <Skeleton height={280} variant="rounded" />
      ) : (
        <>
          {tab === 'rare' && rows.length < total ? (
            <Typography color="text.secondary" sx={{ mb: 1 }} variant="body2">
              Показано перші {rows.length}.
            </Typography>
          ) : null}
          <DeviationTable
            emptyText={empty[tab]}
            key={`${tab}|${report.data.month}`}
            measure={measure}
            onShowChart={(row) => onShowChart(row, subject)}
            rows={rows}
            subject={subject}
          />
        </>
      )}
    </SectionCard>
  );
}
