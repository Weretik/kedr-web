import { formatCover, formatDollars, formatPieces } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Box, Button, Stack, Typography } from '@mui/material';

import { stockToneColor } from '../../../components/cards/tone-chip';

import type { StockSummary, StockTone, SummaryTopRow, SummaryTarget } from '@admin/reports/model';

interface TopList {
  key: keyof StockSummary['top'];
  title: string;
  target: SummaryTarget;
  tone: StockTone;
  value: (row: SummaryTopRow) => string;
}

const lists: TopList[] = [
  {
    key: 'slow',
    title: 'Найбільші залежі',
    target: 'slow',
    tone: 'bad',
    value: (row) => formatDollars(row.dollars),
  },
  {
    key: 'overbought',
    title: 'Найбільше перекупили',
    target: 'over',
    tone: 'warn',
    value: (row) => `запас ${formatCover(row.value)}`,
  },
  {
    key: 'underbought',
    title: 'Не вистачало',
    target: 'under',
    tone: 'bad',
    value: (row) => formatPieces(-row.value),
  },
  {
    key: 'discrepancies',
    title: 'Розбіжності',
    target: 'discrepancies',
    tone: 'neutral',
    value: (row) => `${row.value > 0 ? '+' : ''}${formatPieces(row.value)}`,
  },
];

/** Four top-5 lists with «Усі →» (concept 01-summary). */
export function SummaryTops({
  hrefs,
  period,
  summary,
}: {
  summary: StockSummary;
  hrefs: Record<SummaryTarget, string>;
  /** «на кінець листопада 2026»: every title names its period (R-27). */
  period: string;
}) {
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      {lists.map((list) =>
        summary.top[list.key].length === 0 ? null : (
          <SectionCard
            action={
              <Button href={hrefs[list.target]} size="small">
                Усі →
              </Button>
            }
            key={list.key}
            title={`${list.title} · ${period}`}
          >
            <Stack divider={<Box sx={{ borderBottom: 1, borderColor: 'divider' }} />} spacing={1}>
              {summary.top[list.key].slice(0, 5).map((row) => (
                <Stack
                  direction="row"
                  key={row.code}
                  spacing={2}
                  sx={{ justifyContent: 'space-between' }}
                >
                  <Typography sx={{ overflowWrap: 'anywhere' }} variant="body2">
                    {row.name.replace(' (шт.)', '')}
                  </Typography>
                  <Typography
                    sx={{ color: stockToneColor[list.tone], fontWeight: 700, whiteSpace: 'nowrap' }}
                    variant="body2"
                  >
                    {list.value(row)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </SectionCard>
        ),
      )}
    </Box>
  );
}
