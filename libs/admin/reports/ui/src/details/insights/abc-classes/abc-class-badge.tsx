import { Box } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { AbcClass } from '@admin/reports/model';

/**
 * The small square «A», «B» or «C» (concept 2-abc): A green, B pale green, C grey, the same
 * colors as the bars of «Хто робить оборот».
 */
export function AbcClassBadge({ value }: { value: AbcClass }) {
  const colors = useChartColors();
  const fill = { A: colors.main, B: colors.pale, C: 'action.selected' } as const;

  return (
    <Box
      aria-label={`Клас ${value}`}
      component="span"
      role="img"
      sx={{
        alignItems: 'center',
        bgcolor: fill[value],
        borderRadius: 1,
        color: value === 'A' ? 'primary.contrastText' : 'text.primary',
        display: 'inline-flex',
        flexShrink: 0,
        fontSize: 12,
        fontWeight: 700,
        height: 22,
        justifyContent: 'center',
        width: 22,
      }}
    >
      {value}
    </Box>
  );
}
