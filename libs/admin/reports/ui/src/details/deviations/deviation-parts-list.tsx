import { formatDeviationDifference } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import type { DeviationItem } from '@admin/reports/model';

/** «Хто взяв менше / більше»: buyers of a product, or products of a buyer, by their change. */
export function DeviationPartsList({ item }: { item: DeviationItem }) {
  const fell = item.difference < 0;
  const less = fell ? 'менше' : 'більше';
  const title = item.subject === 'products' ? `Хто взяв ${less}` : `Яких товарів взяв ${less}`;
  if (item.parts.length === 0) return null;

  return (
    <Stack spacing={1}>
      <Typography sx={{ fontWeight: 700 }} variant="subtitle2">
        {title}
      </Typography>
      <Stack component="ul" spacing={0.75} sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {item.parts.map((part) => (
          <Box
            component="li"
            key={part.key}
            sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}
          >
            <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
              {part.name}
            </Typography>
            <Typography
              color={part.difference < 0 ? 'error.main' : 'success.main'}
              sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
              variant="body2"
            >
              {formatDeviationDifference(part.difference, item.measure)}
            </Typography>
          </Box>
        ))}
        {item.othersCount > 0 ? (
          <Box component="li" sx={{ display: 'flex', gap: 2, justifyContent: 'space-between' }}>
            <Typography color="text.secondary" variant="body2">
              Інші {item.othersCount}
            </Typography>
            <Typography
              color="text.secondary"
              sx={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}
              variant="body2"
            >
              {formatDeviationDifference(item.othersDifference, item.measure)}
            </Typography>
          </Box>
        ) : null}
      </Stack>
    </Stack>
  );
}
