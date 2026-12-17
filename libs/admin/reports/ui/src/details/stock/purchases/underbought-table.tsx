import { formatDollars, formatPieces, shortMonth, shortMonthYear } from '@admin/reports/model';
import { Box, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { StockLine } from '../../../components/stock-charts/stock-line';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { UsualCell } from '../../../tables/cells/usual-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { UnderboughtRow } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

interface UnderboughtTableProps {
  rows: readonly UnderboughtRow[];
  /** The months of the stock line, oldest first. */
  months: readonly string[];
  /** «січ–лис»: the months of the stock line. */
  rangeLabel: string;
}

/** «бер 2026: 0 шт, склад закінчився»: the hover text of one stock point. */
export function stockPointTitle(month: string | undefined, stock: number | null): string {
  const when = month ? `${shortMonthYear(month)}: ` : '';
  if (stock === null) return `${when}немає даних`;
  return stock <= 0
    ? `${when}${formatPieces(stock)} на кінець місяця, склад закінчився`
    : `${when}${formatPieces(stock)} на кінець місяця`;
}

/**
 * «Не докупили»: months that ended at zero while the product usually sells; «Недопродали» = the
 * usual month − what sold. Zeros blink on every row (owner 2026-12-17; spec admin/reports/003 R-30).
 */
export function UnderboughtTable({ months, rangeLabel, rows }: UnderboughtTableProps) {
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Місяці з нулем</TableCell>
            <TableCell>
              Залишок {rangeLabel}
              <Typography
                color="text.secondary"
                component="div"
                sx={{ alignItems: 'center', display: 'flex', gap: 0.5 }}
                variant="caption"
              >
                <Box
                  component="span"
                  sx={{ bgcolor: 'error.main', borderRadius: '50%', height: 7, width: 7 }}
                />
                місяць закінчився з нулем
              </Typography>
            </TableCell>
            <TableCell align="right">Зазвичай, шт/міс</TableCell>
            <TableCell align="right">Недопродали</TableCell>
            <TableCell align="right">≈ $</TableCell>
            <TableCell>Що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.code}>
              <TableCell>
                <StockProductCell code={row.code} group={row.group} name={row.name} />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {row.zeroMonths.map((month) => (
                    <ToneChip blink key={month} label={shortMonth(month)} tone="bad" />
                  ))}
                </Box>
              </TableCell>
              <TableCell>
                <StockLine
                  blink
                  label={`Залишок «${row.name}»`}
                  pointTitle={(index) =>
                    stockPointTitle(months[index], row.endStocks[index] ?? null)
                  }
                  values={row.endStocks}
                />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                <UsualCell
                  mean={String(Math.round(row.average))}
                  median={String(Math.round(row.median))}
                />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatPieces(row.lostQuantity)}
              </TableCell>
              <TableCell align="right" sx={{ ...numberCell, color: 'error.main', fontWeight: 700 }}>
                ≈ {formatDollars(row.lostDollars)}
              </TableCell>
              <TableCell>
                <ToneChip label={`тримати мінімум ${formatPieces(row.keepMinimum)}`} tone="good" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
