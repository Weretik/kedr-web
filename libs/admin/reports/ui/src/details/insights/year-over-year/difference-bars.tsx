import { differenceBars, formatSignedDollars } from '@admin/reports/model';
import { Box, Typography } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { reportEase } from '../../../components/motion/report-motion';

import type { YearOverYearRow } from '@admin/reports/model';

interface DifferenceBarsProps {
  rows: readonly YearOverYearRow[];
  tone: 'good' | 'bad';
  emptyText: string;
}

/** «Найбільше виросли / впали, $»: a name, a bar as long as the change and the dollars. */
export function DifferenceBars({ emptyText, rows, tone }: DifferenceBarsProps) {
  const colors = useChartColors();
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );
  const color = tone === 'good' ? colors.main : colors.bad;

  return (
    <Box
      component="ol"
      sx={{
        alignItems: 'center',
        display: 'grid',
        gap: 1.25,
        gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr) auto',
        listStyle: 'none',
        m: 0,
        p: 0,
      }}
    >
      {differenceBars(rows).map((row) => (
        <Box component="li" key={row.key} sx={{ display: 'contents' }}>
          <Typography noWrap title={row.name} variant="body2">
            {row.name}
          </Typography>
          <Box
            aria-hidden
            sx={{
              animation: `grow-bar 500ms ${reportEase} both`,
              bgcolor: color,
              borderRadius: 1,
              height: 14,
              transformOrigin: 'left',
              width: `${Math.max(row.width, 2)}%`,
              '@keyframes grow-bar': {
                from: { transform: 'scaleX(0)' },
                to: { transform: 'none' },
              },
            }}
          />
          <Typography
            align="right"
            color={color}
            sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
            variant="body2"
          >
            {formatSignedDollars(row.difference)}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
