import { formatMonthTitle, searchDeviationRows } from '@admin/reports/model';
import { Appear, DeviationTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Button, Skeleton, TextField, Typography } from '@mui/material';
import { useState } from 'react';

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
  const [search, setSearch] = useState('');
  const all = report.data?.[tab] ?? [];
  const rows = searchDeviationRows(all, search);
  const total = tab === 'rare' ? (report.data?.rareTotal ?? 0) : all.length;

  return (
    <SectionCard
      action={
        <TextField
          label="Пошук"
          onChange={(event) => setSearch(event.target.value)}
          placeholder={subject === 'products' ? 'Назва або код товару' : 'Назва або код покупця'}
          size="small"
          sx={{ width: { xs: '100%', sm: 240 } }}
          value={search}
        />
      }
      title={report.data ? `${titles[subject]}: ${total}` : titles[subject]}
    >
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
          {tab === 'rare' && all.length < total ? (
            <Typography color="text.secondary" sx={{ mb: 1 }} variant="body2">
              Показано перші {all.length}.
            </Typography>
          ) : null}
          <Appear key={`${tab}|${report.data.month}|${measure}`}>
            <DeviationTable
              emptyText={search.trim() ? 'Нічого не знайдено.' : empty[tab]}
              key={search}
              measure={measure}
              monthTitle={`За ${formatMonthTitle(report.data.month).toLowerCase()}`}
              onShowChart={(row) => onShowChart(row, subject)}
              rows={rows}
              subject={subject}
            />
          </Appear>
        </>
      )}
    </SectionCard>
  );
}
