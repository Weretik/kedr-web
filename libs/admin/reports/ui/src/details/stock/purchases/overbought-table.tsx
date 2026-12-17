import {
  coverBar,
  formatCover,
  formatDollars,
  formatPerMonth,
  formatPieces,
  formatSalesMonth,
} from '@admin/reports/model';
import { Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { stockToneColor, ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { FillBar } from '../../../components/stock-charts/fill-bar';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { OverboughtRow } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/**
 * «Перекупили»: the incoming after which the stock lasts over 6 months; the bar is 24 months with a
 * mark at 6, «Зайве» is everything over 3 months (spec admin/reports/003 R-30).
 */
export function OverboughtTable({ rows }: { rows: readonly OverboughtRow[] }) {
  const colors = useChartColors();
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Прихід</TableCell>
            <TableCell align="right">Прийшло, шт</TableCell>
            <TableCell align="right">Продавали до того</TableCell>
            <TableCell align="right">Стало на складі</TableCell>
            <TableCell>Вистачить на</TableCell>
            <TableCell align="right">Зайве</TableCell>
            <TableCell>Що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const bar = coverBar(row.coverMonths, 24);
            const tone = (row.coverMonths ?? 0) > 12 ? 'bad' : 'warn';
            return (
              <TableRow key={`${row.code}-${row.month}`}>
                <TableCell>
                  <StockProductCell code={row.code} group={row.group} name={row.name} />
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  {formatSalesMonth(row.month).toLowerCase()}
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
                  {formatPieces(row.incoming)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatPerMonth(row.averageBefore)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatPieces(row.endStock)}
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <FillBar
                      color={tone === 'bad' ? colors.bad : colors.warn}
                      markAt={25}
                      percent={bar.width}
                      track={colors.track}
                    />
                    <Typography
                      sx={{ color: stockToneColor[tone], fontWeight: 700, whiteSpace: 'nowrap' }}
                      variant="body2"
                    >
                      {formatCover(row.coverMonths)}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  <Typography sx={{ color: 'warning.main', fontWeight: 700 }} variant="body2">
                    {formatDollars(row.extraDollars)}
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    {formatPieces(row.extraQuantity)} понад 3 міс
                  </Typography>
                </TableCell>
                <TableCell>
                  <ToneChip
                    label={`наступна партія ≤ ${formatPieces(row.nextBatchMax)}`}
                    tone="good"
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
