import { periodPlate } from '@admin/reports/model';
import { Box, Typography } from '@mui/material';

import type { SalesPeriod } from '@admin/reports/model';

interface PeriodPlateProps {
  period?: SalesPeriod;
  /** A ready text instead of a period: «На кінець листопада 2026» · «грудень ще не повний». */
  text?: { title: string; compare: string };
  /** False when the same months of last year are not stored. */
  hasLastYear?: boolean;
}

/** The green plate beside the period bar: what is compared with what, in words (R-18). */
export function PeriodPlate({ hasLastYear = true, period, text }: PeriodPlateProps) {
  const plate = text ?? (period ? periodPlate(period, hasLastYear) : { title: '', compare: '' });

  return (
    <Box
      aria-live="polite"
      sx={(theme) => ({
        alignItems: 'baseline',
        bgcolor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 10%, transparent)`,
        border: 1,
        borderColor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 30%, transparent)`,
        borderRadius: 2,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1,
        px: 1.5,
        py: 0.75,
      })}
    >
      <Typography component="span" sx={{ fontWeight: 700 }} variant="body2">
        {plate.title}
      </Typography>
      <Typography color="text.secondary" component="span" variant="caption">
        {plate.compare}
      </Typography>
    </Box>
  );
}
