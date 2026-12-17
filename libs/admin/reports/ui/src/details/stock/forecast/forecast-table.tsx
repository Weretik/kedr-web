import { formatDays, formatDollars, formatPieces, formatQuantity } from '@admin/reports/model';
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { paleColor, useChartColors } from '../../../components/charts/chart-colors';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { UsualCell } from '../../../tables/cells/usual-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { ForecastRow, StockTone } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;
const daysTone = (days: number | null): StockTone =>
  days === null ? 'neutral' : days < 7 ? 'bad' : days < 30 ? 'warn' : 'good';

interface ForecastTableProps {
  rows: readonly ForecastRow[];
  /** «Січень 2026 продали», «Прогноз січ · лют · бер». */
  lastYearLabel: string;
  forecastLabel: string;
}

/** «Що взяти»: forecast = sold per month × the season; buy = forecast − stock now (R-31). */
export function ForecastTable({ forecastLabel, lastYearLabel, rows }: ForecastTableProps) {
  const colors = useChartColors();
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell align="right">На складі</TableCell>
            <TableCell align="right">Продаємо, шт/міс</TableCell>
            <TableCell align="right">{lastYearLabel}</TableCell>
            <TableCell>{forecastLabel}</TableCell>
            <TableCell>Вистачить</TableCell>
            <TableCell align="right">Взяти</TableCell>
            <TableCell align="right">Сума</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const top = Math.max(1, ...row.forecast);
            return (
              <TableRow key={row.code}>
                <TableCell>
                  <StockProductCell code={row.code} group={row.group} name={row.name} />
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatQuantity(row.stock)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  <UsualCell
                    mean={String(Math.round(row.average))}
                    median={String(Math.round(row.median))}
                  />
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, color: 'text.secondary' }}>
                  {row.sameMonthLastYear === null ? '—' : formatQuantity(row.sameMonthLastYear)}
                </TableCell>
                <TableCell>
                  <Stack
                    aria-label={`${forecastLabel}: ${row.forecast.join(', ')}`}
                    direction="row"
                    spacing={0.75}
                    sx={{ alignItems: 'flex-end' }}
                  >
                    {row.forecast.map((value, index) => (
                      <Box key={index} sx={{ textAlign: 'center' }}>
                        <Box
                          sx={{
                            bgcolor: index ? paleColor(colors.main) : colors.main,
                            borderRadius: 1,
                            height: Math.max(3, Math.round((value / top) * 24)),
                            mx: 'auto',
                            width: 28,
                          }}
                        />
                        <Typography color="text.secondary" variant="caption">
                          {formatQuantity(value)}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </TableCell>
                <TableCell>
                  <ToneChip label={formatDays(row.daysOfStock)} tone={daysTone(row.daysOfStock)} />
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ ...numberCell, color: 'success.main', fontWeight: 800 }}
                >
                  {formatPieces(row.buy)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  ≈ {formatDollars(row.dollars)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
