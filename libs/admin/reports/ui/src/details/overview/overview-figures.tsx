import { figureDelta, formatDollars, formatToMonth } from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { FigureCard } from '../../components/cards/figure-card';

import type { ComparisonBase, OverviewFigure, SalesOverview } from '@admin/reports/model';

interface FigureEntry {
  label: string;
  figure: OverviewFigure;
  format: (value: number) => string;
}

const count = (value: number) => String(Math.round(value));

/**
 * The four figures of the month in dollars (concept A), each against «зазвичай» and the same month
 * last year at once (owner 2026-12-17: no «Порівнювати з» switch on «Огляд»); «зазвичай» is the
 * median of the compared months, its average under it.
 */
export function OverviewFigures({ overview }: { overview: SalesOverview }) {
  const cards: FigureEntry[] = [
    { label: 'Оборот, $', figure: overview.turnover, format: formatDollars },
    { label: 'Покупців', figure: overview.buyers, format: count },
    { label: 'Товарів продано', figure: overview.products, format: count },
    { label: 'Середній чек, $', figure: overview.averageCheck, format: formatDollars },
  ];
  const bases: { base: ComparisonBase; label: string }[] = [
    { base: 'usual', label: 'до звичайного' },
    ...(overview.lastYearMonth
      ? [{ base: 'lastYear' as const, label: formatToMonth(overview.lastYearMonth) }]
      : []),
  ];

  return (
    <Box
      sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}
    >
      {cards.map((card) => (
        <FigureCard
          key={card.label}
          label={card.label}
          value={card.format(card.figure.current).replace(' $', '')}
        >
          {bases.map(({ base, label }) => {
            const kind = card.format === count ? 'count' : 'money';
            const delta = figureDelta(card.figure, base, kind);
            return delta ? (
              <Stack direction="row" key={base} sx={{ justifyContent: 'space-between' }}>
                <Typography color="text.secondary" variant="body2">
                  {label}
                </Typography>
                <Typography
                  color={delta.good ? 'success.main' : 'error.main'}
                  sx={{ fontWeight: 700 }}
                  variant="body2"
                >
                  {delta.text}
                </Typography>
              </Stack>
            ) : null;
          })}
          {/* «Зазвичай» is the median, the average next to it (owner 2026-12-17). */}
          <Typography color="text.secondary" variant="caption">
            зазвичай {card.format(card.figure.usual)} · сер. {card.format(card.figure.mean)}
          </Typography>
        </FigureCard>
      ))}
    </Box>
  );
}
