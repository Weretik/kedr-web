import { formatShare } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { ShareBar } from './share-bar';

import type { AbcTopBuyer } from '@admin/reports/model';

/** The five biggest buyers with a bar of their share (the biggest bar is full). */
export function TopBuyersList({ buyers }: { buyers: readonly AbcTopBuyer[] }) {
  const largest = Math.max(...buyers.map((buyer) => buyer.share), 0) || 1;
  return (
    <Stack component="ul" spacing={1} sx={{ listStyle: 'none', m: 0, p: 0 }}>
      {buyers.map((buyer) => (
        <Box
          component="li"
          key={buyer.key}
          sx={{
            alignItems: 'center',
            display: 'grid',
            gap: 1.5,
            gridTemplateColumns: 'minmax(0, 1fr) auto 56px',
          }}
        >
          <Typography noWrap title={buyer.name} variant="body2">
            {buyer.name}
          </Typography>
          <ShareBar percent={(buyer.share / largest) * 100} />
          <Typography
            align="right"
            sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}
            variant="body2"
          >
            {formatShare(buyer.share)}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}
