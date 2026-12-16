import { formatDollars, formatShortMonth } from '@admin/reports/model';
import { Box, Stack, Tooltip, Typography } from '@mui/material';

import type { LostBuyer } from '@admin/reports/model';

interface LostBuyersListProps {
  buyers: readonly LostBuyer[];
  total: number;
  /** The usual months, oldest first: one dot each, green where the buyer bought. */
  months: readonly string[];
}

/** «Перестали брати»: regular buyers with nothing this month, the costliest first (concept A). */
export function LostBuyersList({ buyers, months, total }: LostBuyersListProps) {
  if (buyers.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Усі постійні покупці щось узяли.
      </Typography>
    );

  return (
    <Stack spacing={1}>
      {buyers.map((buyer) => (
        <Box
          key={buyer.key}
          sx={{
            alignItems: 'center',
            borderBottom: 1,
            borderColor: 'divider',
            display: 'grid',
            gap: 1.5,
            gridTemplateColumns: 'minmax(0, 1fr) auto 96px',
            py: 1,
          }}
        >
          <Typography noWrap sx={{ fontWeight: 600 }} title={buyer.name} variant="body2">
            {buyer.name}
          </Typography>
          <Stack
            aria-label={`Брав у ${buyer.monthsBought.length} з ${months.length} місяців`}
            direction="row"
            spacing={0.5}
          >
            {months.map((month) => (
              <Tooltip key={month} title={formatShortMonth(month)}>
                <Box
                  sx={{
                    bgcolor: buyer.monthsBought.includes(month) ? 'primary.main' : 'divider',
                    borderRadius: '50%',
                    height: 8,
                    width: 8,
                  }}
                />
              </Tooltip>
            ))}
          </Stack>
          <Typography align="right" color="error.main" sx={{ fontWeight: 800 }} variant="body2">
            −{formatDollars(buyer.usual)}
          </Typography>
        </Box>
      ))}
      {total > buyers.length ? (
        <Typography color="text.secondary" variant="body2">
          І ще {total - buyers.length}.
        </Typography>
      ) : null}
    </Stack>
  );
}
