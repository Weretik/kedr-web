import { formatSignedDollars } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import type { OverviewDriver, OverviewDrivers } from '@admin/reports/model';

/**
 * «Хто дав ріст і хто падіння» (concept A): the difference with the base in dollars as bars from the
 * middle line, gains to the right in green, losses to the left in red.
 */
export function DriversList({ drivers }: { drivers: OverviewDrivers }) {
  const rows: OverviewDriver[] = [...drivers.growth, ...[...drivers.decline].reverse()];
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Немає з чим порівняти.
      </Typography>
    );
  const largest = Math.max(...rows.map((row) => Math.abs(row.difference)));

  return (
    <Stack component="ul" spacing={1} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {rows.map((row) => {
        const width = `${(Math.abs(row.difference) / largest) * 48}%`;
        const up = row.difference > 0;
        return (
          <Box
            component="li"
            key={row.key}
            sx={{
              alignItems: 'center',
              display: 'grid',
              gap: 1.5,
              gridTemplateColumns: { xs: '1fr 88px', md: 'minmax(0, 260px) 1fr 96px' },
            }}
          >
            <Typography noWrap sx={{ fontWeight: 600 }} title={row.name} variant="body2">
              {row.name}
            </Typography>
            <Box
              aria-hidden
              sx={{ display: { xs: 'none', md: 'block' }, height: 14, position: 'relative' }}
            >
              <Box
                sx={{
                  bgcolor: 'text.primary',
                  bottom: -3,
                  left: '50%',
                  position: 'absolute',
                  top: -3,
                  width: 2,
                }}
              />
              <Box
                sx={{
                  bgcolor: up ? 'primary.main' : 'error.main',
                  borderRadius: 1,
                  bottom: 0,
                  position: 'absolute',
                  top: 0,
                  width,
                  ...(up ? { left: '50%' } : { right: '50%' }),
                }}
              />
            </Box>
            <Typography
              align="right"
              color={up ? 'success.main' : 'error.main'}
              sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800 }}
              variant="body2"
            >
              {formatSignedDollars(row.difference)}
            </Typography>
          </Box>
        );
      })}
    </Stack>
  );
}
