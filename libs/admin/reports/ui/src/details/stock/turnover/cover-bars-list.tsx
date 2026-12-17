import { coverBar, formatCover } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Box, Typography } from '@mui/material';

import { stockToneColor } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { FillBar } from '../../../components/stock-charts/fill-bar';

import type { TurnoverGroup } from '@admin/reports/model';

const scale = 21;

/**
 * «На скільки місяців вистачить складу, по групах»: the mark is 3 months, red past 6, the two
 * worst blink (spec admin/reports/003 R-32).
 */
export function CoverBarsList({
  groups,
  title,
}: {
  groups: readonly TurnoverGroup[];
  title: string;
}) {
  const colors = useChartColors();
  const toneColors = {
    bad: colors.bad,
    warn: colors.warn,
    good: colors.pale,
    info: colors.line,
    neutral: colors.muted,
  };
  const shown = groups.filter((group) => group.coverMonths !== null).slice(0, 12);
  return (
    <SectionCard title={title}>
      <Typography color="text.secondary" variant="body2">
        Риска — 3 місяці. Червоним — більше 6 місяців.
      </Typography>
      {shown.map((group, index) => {
        const bar = coverBar(group.coverMonths, scale);
        return (
          <Box
            key={group.group}
            sx={{
              alignItems: 'center',
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: '1fr', md: 'minmax(180px, 330px) 1fr 90px' },
            }}
          >
            <Typography noWrap sx={{ fontWeight: 600 }} variant="body2">
              {group.group.replace(/^KEDR /, '')}
            </Typography>
            <FillBar
              blink={bar.tone === 'bad' && index < 2}
              color={toneColors[bar.tone]}
              delay={index * 50}
              height={14}
              markAt={(3 / scale) * 100}
              percent={bar.width}
              track={colors.track}
              width="100%"
            />
            <Typography
              sx={{ color: stockToneColor[bar.tone], fontWeight: 800, textAlign: { md: 'right' } }}
              variant="body2"
            >
              {formatCover(group.coverMonths)}
            </Typography>
          </Box>
        );
      })}
    </SectionCard>
  );
}
