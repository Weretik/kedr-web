import { formatDollars } from '@admin/reports/model';
import { Box, Card, CardContent, Typography } from '@mui/material';

import type { BuyerSuggestions } from '@admin/reports/model';

interface Figure {
  label: string;
  value: string;
  hint: string;
  good?: boolean;
}

/** «Бере на місяць», «Товарів бере», «Схожих покупців», «Можна додати» (concept 5-offer). */
export function SuggestionFigures({ value }: { value: BuyerSuggestions }) {
  const figures: Figure[] = [
    { label: 'Бере на місяць', value: formatDollars(value.perMonth), hint: 'зазвичай' },
    { label: 'Товарів бере', value: String(value.products), hint: 'за 12 місяців' },
    { label: 'Схожих покупців', value: String(value.similar), hint: 'беруть ті самі товари' },
    {
      label: 'Можна додати',
      value: `≈ ${formatDollars(value.potentialPerMonth)} / міс.`,
      hint: 'якщо візьме все зі списку',
      good: true,
    },
  ];

  return (
    <Box
      sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}
    >
      {figures.map((figure) => (
        <Card key={figure.label} variant="outlined">
          <CardContent>
            <Typography color="text.secondary" variant="subtitle2">
              {figure.label}
            </Typography>
            <Typography
              color={figure.good ? 'success.main' : 'text.primary'}
              sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800 }}
              variant="h5"
            >
              {figure.value}
            </Typography>
            <Typography color="text.secondary" variant="caption">
              {figure.hint}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
