import { formatSalesMonth, indexSeries, summaryTrendNote } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Stack, Typography } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { ChartLegend } from '../../../components/charts/chart-legend';
import { IndexLinesChart } from '../../../components/stock-charts/index-lines-chart';

import type { StockSummary } from '@admin/reports/model';

/** «Склад і продажі»: the first window month = 100 % and the note of the last change (spec admin/reports/003 R-28). */
export function SummaryTrendCard({ summary, title }: { summary: StockSummary; title: string }) {
  const colors = useChartColors();
  const data = indexSeries(summary.series);
  const note = summaryTrendNote(summary.series);
  return (
    <SectionCard title={title}>
      <Typography color="text.secondary" variant="body2">
        {formatSalesMonth(summary.from)} = 100 %. Червона — гроші в складі, зелена — оборот за
        місяць.
      </Typography>
      <Stack spacing={1}>
        <ChartLegend
          items={[
            { color: colors.bad, label: 'гроші в складі' },
            { color: colors.main, label: 'оборот' },
          ]}
        />
        <IndexLinesChart labels={data.labels} sales={data.sales} stock={data.stock} />
        {note ? <Alert severity={note.tone === 'bad' ? 'error' : 'info'}>{note.text}</Alert> : null}
      </Stack>
    </SectionCard>
  );
}
