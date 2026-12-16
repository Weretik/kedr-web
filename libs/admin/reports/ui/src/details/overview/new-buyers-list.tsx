import { formatDollars } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import type { NewBuyer } from '@admin/reports/model';

/** «Нові цього місяця»: buyers with no purchase in the compared months nor last year. */
export function NewBuyersList({ buyers, total }: { buyers: readonly NewBuyer[]; total: number }) {
  if (buyers.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Нових покупців немає.
      </Typography>
    );

  return (
    <Stack spacing={1}>
      {buyers.map((buyer) => (
        <Box
          key={buyer.key}
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            gap: 1.5,
            justifyContent: 'space-between',
            py: 1,
          }}
        >
          <Typography noWrap sx={{ fontWeight: 600 }} title={buyer.name} variant="body2">
            {buyer.name}
          </Typography>
          <Typography
            color="success.main"
            sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}
            variant="body2"
          >
            +{formatDollars(buyer.turnover)}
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
