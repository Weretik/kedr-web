import {
  formatDollars,
  formatPieces,
  shortMonthYear,
  slowActions,
  slowReason,
} from '@admin/reports/model';
import { Box, Stack, TableCell, TableRow, Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { MiniBars } from '../../../components/stock-charts/mini-bars';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';

import type { SlowMode, SlowRow } from '@admin/reports/model';

interface SlowTableRowProps {
  row: SlowRow;
  mode: SlowMode;
  selected: boolean;
  /** The chosen month: the bars are the 24 months up to it. */
  month: string;
  onOpen: (row: SlowRow) => void;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One slow product; a click opens its «Склад» panel. */
export function SlowTableRow({ mode, month, onOpen, row, selected }: SlowTableRowProps) {
  const colors = useChartColors();
  const half = Math.floor(row.sales.length / 2);
  const year = Number(month.slice(0, 4));
  return (
    <TableRow hover onClick={() => onOpen(row)} selected={selected} sx={{ cursor: 'pointer' }}>
      <TableCell>
        <StockProductCell code={row.code} group={row.group} name={row.name} />
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        {formatPieces(row.stock)}
      </TableCell>
      <TableCell align="right" sx={{ ...numberCell, color: 'error.main', fontWeight: 700 }}>
        {formatDollars(row.dollars)}
      </TableCell>
      <TableCell>
        <ToneChip
          label={row.lastSale ? shortMonthYear(row.lastSale) : 'не було'}
          tone={row.monthsWithoutSales >= 12 ? 'bad' : 'warn'}
        />
        <Typography color="text.secondary" component="div" variant="caption">
          {row.monthsWithoutSales} міс тому
        </Typography>
      </TableCell>
      <TableCell>
        <MiniBars
          colorOf={() => colors.main}
          emptyColor={colors.track}
          label={`Продажі «${row.name}» по місяцях`}
          separatorAt={half || undefined}
          values={row.sales}
        />
        <Stack direction="row" sx={{ justifyContent: 'space-between', width: 160 }}>
          <Typography color="text.secondary" variant="caption">
            {year - 1}
          </Typography>
          <Typography color="text.secondary" variant="caption">
            {year}
          </Typography>
        </Stack>
      </TableCell>
      <TableCell sx={{ maxWidth: 330, minWidth: 260 }}>
        <Typography variant="body2">{slowReason(row, mode)}</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.75 }}>
          {slowActions(row, mode).map((action) => (
            <ToneChip key={action.label} label={action.label} tone={action.tone} />
          ))}
        </Box>
      </TableCell>
    </TableRow>
  );
}
