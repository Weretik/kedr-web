import {
  abcClassLabels,
  formatShare,
  formatSubjectCount,
  paretoChartData,
} from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { drawLine, reportEase } from '../../../components/motion/report-motion';

import type { AbcClass, AbcClassSummary, AbcParetoPoint, AbcSubject } from '@admin/reports/model';

interface ParetoChartProps {
  points: readonly AbcParetoPoint[];
  classes: readonly AbcClassSummary[];
  subject: AbcSubject;
  /** The class chosen above the table: its zone is the bright one. */
  chosen: AbcClass;
}

const height = 200;
const shareY = (share: number) => height - (share / 100) * height;

/**
 * «Хто робить оборот» (owner 2026-12-17): how much turnover the first N % of rows make, the zones
 * A/B/C under the curve, the chosen class bright, a dashed 80 %; the curve draws itself once.
 */
export function ParetoChart({ chosen, classes, points, subject }: ParetoChartProps) {
  const colors = useChartColors();
  const data = paretoChartData(points, classes);
  const a = classes.find((item) => item.class === 'A');
  const line = data.curve.map((p) => `${p.x * 10},${shareY(p.y)}`).join(' L');
  const area = `M0,${height} L${line} L1000,${height} Z`;

  return (
    <Stack spacing={1}>
      {a ? (
        <Typography sx={{ fontWeight: 600 }} variant="body2">
          <Box component="span" sx={{ color: 'primary.main', fontWeight: 800 }}>
            {formatSubjectCount(a.count, subject)} ({data.aRowShare} %)
          </Box>{' '}
          дають {formatShare(Math.round(a.share))} обороту
        </Typography>
      ) : null}
      <Box
        aria-label="Хто робить оборот"
        component="svg"
        preserveAspectRatio="none"
        role="img"
        sx={{ display: 'block', height, overflow: 'visible', width: '100%' }}
        viewBox={`0 0 1000 ${height}`}
      >
        {data.zones.map((zone) => (
          <rect
            fill={zone.name === chosen ? colors.pale : colors.track}
            height={height}
            key={zone.name}
            opacity={zone.name === chosen ? 0.7 : 0.5}
            width={(zone.to - zone.from) * 10}
            x={zone.from * 10}
            y={0}
          />
        ))}
        <path d={area} fill={colors.main} opacity={0.12} />
        <line
          stroke={colors.usual}
          strokeDasharray="6 4"
          vectorEffect="non-scaling-stroke"
          x1={0}
          x2={1000}
          y1={shareY(80)}
          y2={shareY(80)}
        />
        <Box
          component="path"
          d={`M${line}`}
          fill="none"
          pathLength={1}
          stroke={colors.main}
          strokeWidth={3}
          sx={{ animation: `${drawLine} 900ms ${reportEase} both`, strokeDasharray: 1 }}
          vectorEffect="non-scaling-stroke"
        />
      </Box>
      <Box sx={{ display: 'flex', fontSize: 13, fontWeight: 800 }}>
        {data.zones.map((zone) => (
          <Box
            key={zone.name}
            sx={{
              color: zone.name === chosen ? 'primary.main' : 'text.secondary',
              textAlign: 'center',
              width: `${zone.to - zone.from}%`,
            }}
          >
            {zone.to - zone.from >= 6 ? `${zone.name} · ${abcClassLabels[zone.name]}` : zone.name}
          </Box>
        ))}
      </Box>
      <Typography color="textSecondary" variant="caption">
        {subject === 'products' ? 'товари' : 'покупці'} від найбільшого обороту до найменшого → ·
        жовта лінія — 80 % обороту
      </Typography>
    </Stack>
  );
}
