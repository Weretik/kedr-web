import {
  formatChange,
  formatDollars,
  formatPieces,
  formatProducts,
  monthGenitive,
  monthYearGenitive,
} from '@admin/reports/model';
import { Stack, Typography } from '@mui/material';

import { ChoiceCard } from '../../../components/cards/choice-card';
import { ChoiceCardGrid } from '../../../components/cards/choice-card-grid';
import { ToneChip } from '../../../components/cards/tone-chip';

import type { StockChange, StockSummary } from '@admin/reports/model';
import type { ReactNode } from 'react';

const Note = ({ children, chips }: { children: ReactNode; chips?: ReactNode }) => (
  <Stack spacing={1}>
    <Typography color="text.secondary" variant="body2">
      {children}
    </Typography>
    {chips ? (
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
        {chips}
      </Stack>
    ) : null}
  </Stack>
);

const changeChip = (change: StockChange, text: string) =>
  change === null ? null : (
    <ToneChip label={`${formatChange(change)} ${text}`} tone={change > 0 ? 'bad' : 'good'} />
  );

/** «Гроші в складі», «Залежі», «Недопродали через нуль», «Перекупили» (spec admin/reports/003 R-28). */
export function SummaryCards({ summary }: { summary: StockSummary }) {
  const previous = summary.series[summary.series.length - 2]?.month;
  const toPrevious = previous ? `до ${monthGenitive(previous)}` : '';
  const sameYear = summary.from.slice(0, 4) === summary.month.slice(0, 4);
  const sinceFirst = `з ${sameYear ? monthGenitive(summary.from) : monthYearGenitive(summary.from)}`;
  return (
    <ChoiceCardGrid label="Підсумок складу">
      <ChoiceCard
        label="Гроші в складі"
        note={
          <Note
            chips={
              <>
                {changeChip(summary.stock.change, toPrevious)}
                {changeChip(summary.stock.changeFromFirst, sinceFirst)}
              </>
            }
          >
            на кінець {monthYearGenitive(summary.month)}, за ціною продажу
          </Note>
        }
        tone={(summary.stock.change ?? 0) > 0 ? 'bad' : 'neutral'}
        value={formatDollars(summary.stock.dollars)}
      />
      <ChoiceCard
        label="Залежі"
        note={
          <Note
            chips={
              <>
                {changeChip(summary.slow.change, toPrevious)}
                {summary.slow.highestOfWindow ? (
                  <ToneChip label="найбільше за 12 міс" tone="bad" />
                ) : null}
              </>
            }
          >
            {formatProducts(summary.slow.count)} без продажів 3+ міс
          </Note>
        }
        tone="bad"
        value={formatDollars(summary.slow.dollars)}
      />
      <ChoiceCard
        attention={summary.lost.count > 0}
        label="Недопродали через нуль"
        note={
          <Note chips={<ToneChip label={`≈ ${formatPieces(summary.lost.quantity)}`} tone="warn" />}>
            {formatProducts(summary.lost.count)} закінчувались
          </Note>
        }
        value={`≈ ${formatDollars(summary.lost.dollars)}`}
      />
      <ChoiceCard
        label="Перекупили"
        note={
          <Note>
            {formatProducts(summary.overbought.count)}: після приходу запасу більше ніж на 6 міс
          </Note>
        }
        tone="warn"
        value={formatDollars(summary.overbought.dollars)}
      />
    </ChoiceCardGrid>
  );
}
