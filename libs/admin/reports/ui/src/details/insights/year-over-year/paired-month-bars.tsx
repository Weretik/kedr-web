import { formatDollars, formatShortMonth, pairedMonthBars } from '@admin/reports/model';
import { Box, Tooltip } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { YearOverYearMonth } from '@admin/reports/model';

interface PairedMonthBarsProps {
  months: readonly YearOverYearMonth[];
  label: string;
}

/** The small chart of a row: each month last year (grey) beside this year (green). */
export function PairedMonthBars({ label, months }: PairedMonthBarsProps) {
  const bars = pairedMonthBars(months);
  const colors = useChartColors();

  return (
    <Box
      aria-label={label}
      role="img"
      sx={{ alignItems: 'flex-end', display: 'flex', gap: 0.5, height: 32, minWidth: 120 }}
    >
      {bars.map((bar, index) => {
        const source = months[index];
        return (
          <Tooltip
            key={bar.month}
            title={`${formatShortMonth(bar.month)}: ${formatDollars(source?.base ?? 0)} → ${formatDollars(source?.current ?? 0)}`}
          >
            <Box sx={{ alignItems: 'flex-end', display: 'flex', gap: '1px', height: '100%' }}>
              {[
                { height: bar.base, color: colors.muted },
                { height: bar.current, color: colors.main },
              ].map((part, partIndex) => (
                <Box
                  key={partIndex}
                  sx={{
                    bgcolor: part.color,
                    borderRadius: '1px',
                    height: `${Math.max(part.height, 3)}%`,
                    width: 4,
                  }}
                />
              ))}
            </Box>
          </Tooltip>
        );
      })}
    </Box>
  );
}
