import { dollarSeries, summaryTrendNote } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Stack } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { ChartLegend } from '../../../components/charts/chart-legend';
import { MoneyLinesChart } from '../../../components/stock-charts/money-lines-chart';

import type { StockSummary } from '@admin/reports/model';

/**
 * «Склад і продажі»: money in stock and monthly turnover in dollars, the note of the last change
 * (spec admin/reports/003 R-28); colours named once, by the legend (owner 2026-12-17).
 */
export function SummaryTrendCard({ summary, title }: { summary: StockSummary; title: string }) {
  const colors = useChartColors();
  const data = dollarSeries(summary.series);
  const note = summaryTrendNote(summary.series);
  return (
    <SectionCard sx={{ overflow: 'visible' }} title={title}>
      <Stack spacing={1}>
        <ChartLegend
          items={[
            { color: colors.bad, label: 'гроші в складі' },
            { color: colors.main, label: 'оборот за місяць' },
          ]}
        />
        <MoneyLinesChart labels={data.labels} sales={data.sales} stock={data.stock} />
        {note ? <Alert severity={note.tone === 'bad' ? 'error' : 'info'}>{note.text}</Alert> : null}
      </Stack>
    </SectionCard>
  );
}
