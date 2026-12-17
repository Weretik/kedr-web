import { formatDollars, formatPieces, shortMonth } from '@admin/reports/model';
import { Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { StockLine } from '../../../components/stock-charts/stock-line';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { UnderboughtRow } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

interface UnderboughtTableProps {
  rows: readonly UnderboughtRow[];
  /** «січ–лис»: the months of the stock line. */
  rangeLabel: string;
}

/**
 * «Не докупили»: months that ended at zero while the product usually sells; «Недопродали» = the
 * usual month − what sold. Zeros blink on the first three rows (spec admin/reports/003 R-30).
 */
export function UnderboughtTable({ rangeLabel, rows }: UnderboughtTableProps) {
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Місяці з нулем</TableCell>
            <TableCell>Залишок {rangeLabel}</TableCell>
            <TableCell align="right">Зазвичай, шт/міс</TableCell>
            <TableCell align="right">Недопродали</TableCell>
            <TableCell align="right">≈ $</TableCell>
            <TableCell>Що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row.code}>
              <TableCell>
                <StockProductCell code={row.code} group={row.group} name={row.name} />
              </TableCell>
              <TableCell>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {row.zeroMonths.map((month) => (
                    <ToneChip blink={index < 3} key={month} label={shortMonth(month)} tone="bad" />
                  ))}
                </Box>
              </TableCell>
              <TableCell>
                <StockLine
                  blink={index < 3}
                  label={`Залишок «${row.name}»`}
                  values={row.endStocks}
                />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {Math.round(row.average)}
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
