import { formatShare, formatSubjectCount, paretoChartData } from '@admin/reports/model';
import { Stack, Typography } from '@mui/material';
import { BarPlot } from '@mui/x-charts/BarChart';
import { ChartsContainer } from '@mui/x-charts/ChartsContainer';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import { LinePlot } from '@mui/x-charts/LineChart';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { AbcClassSummary, AbcParetoPoint, AbcSubject } from '@admin/reports/model';

interface ParetoChartProps {
  points: readonly AbcParetoPoint[];
  classes: readonly AbcClassSummary[];
  subject: AbcSubject;
}

/**
 * «Хто робить оборот» (concept 2-abc): a bar per row from the biggest to the smallest, colored by
 * class, the cumulative share as a line and dashed 80 % and 95 %.
 */
export function ParetoChart({ classes, points, subject }: ParetoChartProps) {
  const colors = useChartColors();
  const data = paretoChartData(points);
  const pale = `color-mix(in srgb, ${colors.main} 40%, transparent)`;
  const classColors = { A: colors.main, B: pale, C: colors.muted } as const;
  const share = (value: number | null) => (value === null ? '' : formatShare(value));
  const a = classes.find((item) => item.class === 'A');
  const dashed = { stroke: colors.reference, strokeDasharray: '6 4' };

  return (
    <Stack spacing={1}>
      {a ? (
        <Typography color="primary" sx={{ fontWeight: 600 }} variant="body2">
          A: {formatSubjectCount(a.count, subject)} дають {formatShare(Math.round(a.share))}
        </Typography>
      ) : null}
      <ChartsContainer
        aria-label="Хто робить оборот"
        height={280}
        series={[
          ...(['A', 'B', 'C'] as const).map((name) => ({
            color: classColors[name],
            data: data.bars[name],
            id: `class-${name}`,
            label: `Клас ${name}`,
            stack: 'rows',
            type: 'bar' as const,
            valueFormatter: share,
            yAxisId: 'rows',
          })),
          {
            color: colors.reference,
            data: data.cumulative,
            id: 'cumulative',
            label: 'Накопичено',
            showMark: false,
            type: 'line' as const,
            valueFormatter: share,
            yAxisId: 'share',
          },
        ]}
        xAxis={[{ data: data.labels, id: 'rank', scaleType: 'band', categoryGapRatio: 0.2 }]}
        yAxis={[
          {
            id: 'share',
            max: 100,
            min: 0,
            position: 'left',
            valueFormatter: (v: number) => `${v}%`,
            width: 48,
          },
          { id: 'rows', min: 0, position: 'none' },
        ]}
      >
        <BarPlot />
        <LinePlot />
        <ChartsReferenceLine axisId="share" label="80 %" lineStyle={dashed} y={80} />
        <ChartsReferenceLine axisId="share" label="95 %" lineStyle={dashed} y={95} />
        <ChartsYAxis axisId="share" />
      </ChartsContainer>
      <Typography color="textSecondary" variant="caption">
        {subject === 'products' ? 'товари' : 'покупці'} від найбільшого обороту до найменшого →
      </Typography>
    </Stack>
  );
}
