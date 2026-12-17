import { Box } from '@mui/material';

import type { AbcClass } from '@admin/reports/model';
import type { Theme } from '@mui/material/styles';

/** B is the brand green at a third, like the pale bars of the charts. */
const paleGreen = (theme: Theme) =>
  `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 35%, transparent)`;

/** The small square «A», «B» or «C» (concept 2-abc): A green, B pale green, C grey. */
export function AbcClassBadge({ value }: { value: AbcClass }) {
  return (
    <Box
      aria-label={`Клас ${value}`}
      component="span"
      role="img"
      sx={(theme) => ({
        alignItems: 'center',
        bgcolor:
          value === 'A'
            ? 'primary.main'
            : value === 'B'
              ? paleGreen(theme)
              : (theme.vars ?? theme).palette.action.selected,
        borderRadius: 1,
        color: value === 'A' ? 'primary.contrastText' : 'text.primary',
        display: 'inline-flex',
        flexShrink: 0,
        fontSize: 12,
        fontWeight: 700,
        height: 22,
        justifyContent: 'center',
        width: 22,
      })}
    >
      {value}
    </Box>
  );
}
