import { heatCell } from '@admin/reports/model';
import { Box } from '@mui/material';

import type { HeatLevel } from '@admin/reports/model';
import type { Theme } from '@mui/material/styles';

/** Cell colors from the theme, shared with the legend. */
export const heatFill = (level: HeatLevel) => (theme: Theme) => {
  const palette = (theme.vars ?? theme).palette;
  if (level === 'strong') return palette.primary.main;
  if (level === 'above') return `color-mix(in srgb, ${palette.primary.main} 40%, transparent)`;
  return palette.action.hover;
};

/** A month of a product: strong green with «+N %», pale green above the mean, light grey weak. */
export function HeatCell({ index, month }: { index: number; month: string }) {
  const cell = heatCell(index);
  return (
    <Box
      aria-label={`${month}: ${cell.text || (cell.level === 'above' ? 'вище середнього' : 'слабкий')}`}
      role="img"
      sx={(theme) => ({
        alignItems: 'center',
        bgcolor: heatFill(cell.level)(theme),
        borderRadius: 1,
        color: 'primary.contrastText',
        display: 'flex',
        fontSize: 11,
        fontWeight: 700,
        height: 28,
        justifyContent: 'center',
        minWidth: 40,
        whiteSpace: 'nowrap',
      })}
    >
      {cell.text.replace(' ', '')}
    </Box>
  );
}
