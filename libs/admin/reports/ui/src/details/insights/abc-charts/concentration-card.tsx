import { concentrationParts, formatShare, top10Grew } from '@admin/reports/model';
import { Box, Chip, Stack, Typography } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';

import { TopBuyersList } from './top-buyers-list';
import { useChartColors } from '../../../components/charts/chart-colors';

import type { AbcConcentration } from '@admin/reports/model';

/**
 * «Залежність від великих покупців» (concept 2-abc): the donut top 10 / next 40 / rest, last
 * year's top-10 share (warning color when it grew) and the five biggest buyers.
 */
export function ConcentrationCard({ value }: { value: AbcConcentration }) {
  const colors = useChartColors();
  const palette = {
    top: colors.main,
    next: `color-mix(in srgb, ${colors.main} 40%, transparent)`,
    rest: colors.muted,
  };
  const parts = concentrationParts(value);
  const grew = top10Grew(value);

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <Box sx={{ flexShrink: 0, position: 'relative', width: 160 }}>
          <PieChart
            aria-label={`Топ-10 дають ${formatShare(value.top10Share)} обороту`}
            height={160}
            hideLegend
            series={[
              {
                data: parts.map((part) => ({
                  color: palette[part.id],
                  id: part.id,
                  label: part.label,
                  value: part.share,
                })),
                innerRadius: 52,
                outerRadius: 76,
                valueFormatter: (item) => formatShare(item.value),
              },
            ]}
            width={160}
          />
          <Stack
            sx={{ inset: 0, justifyContent: 'center', position: 'absolute', textAlign: 'center' }}
          >
            <Typography sx={{ fontWeight: 800 }} variant="h5">
              {formatShare(Math.round(value.top10Share))}
            </Typography>
            <Typography color="textSecondary" variant="caption">
              у топ-10
            </Typography>
          </Stack>
        </Box>
        <Stack spacing={1}>
          {parts.map((part) => (
            <Stack direction="row" key={part.id} spacing={1} sx={{ alignItems: 'center' }}>
              <Box sx={{ bgcolor: palette[part.id], borderRadius: 0.5, height: 12, width: 12 }} />
              <Typography variant="body2">
                {part.label} <b>{formatShare(Math.round(part.share))}</b>
              </Typography>
            </Stack>
          ))}
          {value.lastYearTop10Share === null ? null : (
            <Chip
              color={grew ? 'warning' : 'default'}
              label={`торік ${formatShare(Math.round(value.lastYearTop10Share))}`}
              size="small"
              sx={{ alignSelf: 'flex-start' }}
              variant="outlined"
            />
          )}
        </Stack>
      </Stack>
      <TopBuyersList buyers={value.topBuyers.slice(0, 5)} />
    </Stack>
  );
}
