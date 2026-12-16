import { figureDelta, formatDollars } from '@admin/reports/model';
import { Box, Card, CardContent, Typography } from '@mui/material';

import type { OverviewFigure, SalesOverview } from '@admin/reports/model';

interface FigureCard {
  label: string;
  figure: OverviewFigure;
  format: (value: number) => string;
}

const count = (value: number) => String(Math.round(value));

/** The four figures of the month in dollars (concept A): turnover, buyers, products, average check. */
export function OverviewFigures({ overview }: { overview: SalesOverview }) {
  const cards: FigureCard[] = [
    { label: 'Оборот, $', figure: overview.turnover, format: formatDollars },
    { label: 'Покупців', figure: overview.buyers, format: count },
    { label: 'Товарів продано', figure: overview.products, format: count },
    { label: 'Середній чек, $', figure: overview.averageCheck, format: formatDollars },
  ];

  return (
    <Box
      sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}
    >
      {cards.map((card) => {
        const delta = figureDelta(
          card.figure,
          overview.base,
          card.format === count ? 'count' : 'money',
        );
        return (
          <Card key={card.label} variant="outlined">
            <CardContent>
              <Typography color="text.secondary" variant="subtitle2">
                {card.label}
              </Typography>
              <Typography sx={{ fontWeight: 800 }} variant="h4">
                {card.format(card.figure.current).replace(' $', '')}
              </Typography>
              {delta ? (
                <Typography
                  color={delta.good ? 'success.main' : 'error.main'}
                  sx={{ fontWeight: 700 }}
                  variant="body2"
                >
                  {delta.text}
                </Typography>
              ) : null}
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
}
