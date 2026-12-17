import { coverBar, formatCover, formatDollars } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Box, Link, Stack, Typography } from '@mui/material';

import { stockToneColor } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { FillBar } from '../../../components/stock-charts/fill-bar';

import type { StockSummary } from '@admin/reports/model';

interface SummaryGroupsProps {
  summary: StockSummary;
  title: string;
  turnoverHref: string;
}

/** «Де гроші лежать найдовше»: the groups by months of cover, bars on a 21-month scale (R-28). */
export function SummaryGroups({ summary, title, turnoverHref }: SummaryGroupsProps) {
  const colors = useChartColors();
  const toneColors = {
    bad: colors.bad,
    warn: colors.warn,
    good: colors.pale,
    info: colors.line,
    neutral: colors.muted,
  };
  return (
    <SectionCard title={title}>
      <Typography color="text.secondary" variant="body2">
        Група: на скільки місяців продажів вистачить складу.
      </Typography>
      <Stack divider={<Box sx={{ borderBottom: 1, borderColor: 'divider' }} />} spacing={1.25}>
        {summary.groups.slice(0, 5).map((group, index) => {
          const bar = coverBar(group.coverMonths, 21);
          return (
            <Stack key={group.group} spacing={0.75}>
              <Stack direction="row" sx={{ gap: 1, justifyContent: 'space-between' }}>
                <Typography sx={{ fontWeight: 700 }} variant="body2">
                  {group.group.replace(/^KEDR /, '')}
                </Typography>
                <Typography sx={{ whiteSpace: 'nowrap' }} variant="body2">
                  <Box component="b" sx={{ color: stockToneColor[bar.tone] }}>
                    {formatCover(group.coverMonths)}
                  </Box>{' '}
                  · {formatDollars(group.stockDollars)}
                </Typography>
              </Stack>
              <FillBar
                color={toneColors[bar.tone]}
                delay={index * 60}
                percent={bar.width}
                track={colors.track}
                width="100%"
              />
            </Stack>
          );
        })}
      </Stack>
      <Typography color="text.secondary" variant="body2">
        По складу — <b>{formatCover(summary.storeCoverMonths)}</b>.{' '}
        <Link href={turnoverHref} sx={{ fontWeight: 700 }}>
          Оборотність →
        </Link>
      </Typography>
    </SectionCard>
  );
}
