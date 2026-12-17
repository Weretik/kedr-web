import { Typography } from '@mui/material';

import { useChartColors } from '../../components/charts/chart-colors';

interface UsualCellProps {
  /** «Зазвичай»: the median of the compared months, already formatted. */
  median: string;
  /** Their average, already formatted. */
  mean: string;
}

/**
 * «Зазвичай» in a report table (owner 2026-12-17: both): the median in blue as on the charts, the
 * average under it small in yellow.
 */
export function UsualCell({ mean, median }: UsualCellProps) {
  const colors = useChartColors();
  return (
    <>
      <Typography color={colors.median} component="div" sx={{ fontWeight: 700 }} variant="body2">
        {median}
      </Typography>
      <Typography
        color={colors.usual}
        component="div"
        sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}
        variant="caption"
      >
        сер. {mean}
      </Typography>
    </>
  );
}
