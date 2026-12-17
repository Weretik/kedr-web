import { formatMonthTitle, formatPercent, seasonFigures, soonTitle } from '@admin/reports/model';
import { Box, Paper, Typography } from '@mui/material';

import type { Seasonality } from '@admin/reports/model';

const monthName = (month: number) => formatMonthTitle(`2000-${String(month).padStart(2, '0')}-01`);

interface CardProps {
  title: string;
  value: string;
  note: string;
  tone?: 'buy' | 'now';
}

function Figure({ note, title, tone, value }: CardProps) {
  return (
    <Paper
      sx={(theme) => ({
        bgcolor:
          tone === 'buy'
            ? `color-mix(in srgb, ${(theme.vars ?? theme).palette.warning.main} 10%, transparent)`
            : undefined,
        border: 2,
        borderColor: tone === 'buy' ? 'warning.main' : tone === 'now' ? 'primary.main' : 'divider',
        borderRadius: 4,
        p: 2,
      })}
    >
      <Typography sx={{ fontWeight: 700 }} variant="body2">
        {title}
      </Typography>
      <Typography sx={{ fontWeight: 800, my: 0.5 }} variant="h5">
        {value}
      </Typography>
      <Typography color="text.secondary" variant="body2">
        {note}
      </Typography>
    </Paper>
  );
}

/**
 * Four cards on top (variant B, owner 2026-12-17): what to buy soon, this month, the strongest and
 * the weakest month of the year — the answer before any table.
 */
export function SeasonCards({ now, report }: { report: Seasonality; now: Date }) {
  const figures = seasonFigures(report.overall, now.getMonth() + 1);
  const vsUsual = (percent: number) => `${formatPercent(percent)} до звичайного місяця`;

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
      }}
    >
      <Figure
        note={
          report.soonTotal > 0
            ? soonTitle(report.soon).replace('Скоро сезон — ', '')
            : 'зараз нічого'
        }
        title="Скоро сезон"
        tone="buy"
        value={`${report.soonTotal} товарів`}
      />
      {figures.current ? (
        <Figure
          note={vsUsual(figures.current.percent)}
          title="Цей місяць"
          tone="now"
          value={monthName(figures.current.month)}
        />
      ) : null}
      {figures.strongest ? (
        <Figure
          note={vsUsual(figures.strongest.percent)}
          title="Найсильніший місяць"
          value={monthName(figures.strongest.month)}
        />
      ) : null}
      {figures.weakest ? (
        <Figure
          note={vsUsual(figures.weakest.percent)}
          title="Найслабший місяць"
          value={monthName(figures.weakest.month)}
        />
      ) : null}
    </Box>
  );
}
