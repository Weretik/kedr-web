import {
  describeItem,
  formatDeviationDifference,
  formatDeviationValue,
  formatMonthTitle,
  formatPercent,
  itemChartData,
  wholeMonthItem,
} from '@admin/reports/model';
import { Box, Stack, Typography } from '@mui/material';

import { DeviationPartsList } from './deviation-parts-list';
import { DeviationChart } from '../../components/charts/deviation-chart';

import type { DeviationItem } from '@admin/reports/model';
import type { ReactNode } from 'react';

interface DeviationItemViewProps {
  item: DeviationItem;
  /** Links under the chart (the page knows the routes). */
  actions?: ReactNode;
}

const statBox = { border: 1, borderColor: 'divider', borderRadius: 2, flex: 1, p: 1.5 } as const;

/** The panel «Графік» (concept C): a sentence, three numbers, the months and who made the change. */
export function DeviationItemView({ actions, item: stored }: DeviationItemViewProps) {
  // Whole months: the cards say the same «зазвичай» as the dashed line (owner 2026-12-17).
  const item = wholeMonthItem(stored);
  const format = (value: number) => formatDeviationValue(value, item.measure);
  const fell = item.difference < 0;
  const usualLabel = item.base === 'lastYear' ? 'Рік тому' : 'Зазвичай';

  return (
    <Stack spacing={2.5}>
      <Typography variant="body1">{describeItem(item)}</Typography>
      <Stack direction="row" spacing={1.5}>
        <Box sx={statBox}>
          <Typography color="text.secondary" variant="caption">
            За {formatMonthTitle(item.month).toLowerCase()}
            {item.isWholeMonth ? '' : ' (неповний)'}
          </Typography>
          <Typography sx={{ fontWeight: 800 }} variant="h6">
            {format(item.current)}
          </Typography>
          {item.isWholeMonth ? null : (
            <Typography color="textSecondary" variant="caption">
              перераховано на повний місяць
            </Typography>
          )}
        </Box>
        <Box sx={statBox}>
          <Typography color="text.secondary" variant="caption">
            {usualLabel}
          </Typography>
          <Typography sx={{ fontWeight: 800 }} variant="h6">
            {format(item.usual)}
          </Typography>
        </Box>
        <Box sx={statBox}>
          <Typography color="text.secondary" variant="caption">
            Різниця
          </Typography>
          <Typography
            color={fell ? 'error.main' : item.difference > 0 ? 'success.main' : 'text.primary'}
            sx={{ fontWeight: 800 }}
            variant="h6"
          >
            {formatDeviationDifference(item.difference, item.measure)}
          </Typography>
          {item.differencePercent === null ? null : (
            <Typography color="text.secondary" variant="caption">
              {formatPercent(item.differencePercent)}
            </Typography>
          )}
        </Box>
      </Stack>
      <Typography color="text.secondary" variant="body2">
        Стовпчики — продажі по місяцях, жовтий пунктир — «{usualLabel.toLowerCase()}». Червоний —
        найменший, зелений — найбільший, темно-сірий — обраний
        {item.months.some((month) => !month.isWholeMonth) ? ', блідий — місяць ще йде.' : '.'}
      </Typography>
      <DeviationChart data={itemChartData(item)} format={format} />
      <DeviationPartsList item={item} />
      {actions ? <Stack spacing={1}>{actions}</Stack> : null}
    </Stack>
  );
}
