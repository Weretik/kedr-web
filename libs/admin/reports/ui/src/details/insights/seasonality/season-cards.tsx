import {
  formatMonthTitle,
  formatPercent,
  runningMonthCard,
  seasonFigures,
  soonTitle,
  wholeCalendarMonths,
} from '@admin/reports/model';
import { Box } from '@mui/material';

import { FigureCard } from '../../../components/cards/figure-card';

import type { Seasonality } from '@admin/reports/model';

const monthName = (month: number) => formatMonthTitle(`2000-${String(month).padStart(2, '0')}-01`);
const vsUsual = (percent: number) => `${formatPercent(percent)} до звичайного місяця`;

/**
 * Four cards on top (variant B, owner 2026-12-17): what to buy soon, the running month, the
 * strongest and the weakest whole month of the year — the answer before any table.
 */
export function SeasonCards({ now, report }: { report: Seasonality; now: Date }) {
  const currentMonth = now.getMonth() + 1;
  const whole = wholeCalendarMonths(report.firstMonth, report.lastMonth);
  const figures = seasonFigures(report.overall, currentMonth, whole);
  const running = figures.current ? runningMonthCard(figures.current) : null;

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
      }}
    >
      <FigureCard
        label="Скоро сезон"
        note={
          report.soonTotal > 0
            ? soonTitle(report.soon, currentMonth).replace('Скоро сезон — ', '')
            : 'зараз нічого'
        }
        value={`${report.soonTotal} товарів`}
      />
      {running ? <FigureCard label="Цей місяць" note={running.note} value={running.value} /> : null}
      {figures.strongest ? (
        <FigureCard
          label="Найсильніший місяць"
          note={vsUsual(figures.strongest.percent)}
          tone="good"
          value={monthName(figures.strongest.month)}
        />
      ) : null}
      {figures.weakest ? (
        <FigureCard
          label="Найслабший місяць"
          note={vsUsual(figures.weakest.percent)}
          tone="bad"
          value={monthName(figures.weakest.month)}
        />
      ) : null}
    </Box>
  );
}
