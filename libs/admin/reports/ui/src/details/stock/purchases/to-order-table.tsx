import { formatDollars, formatPieces } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { MiniBars } from '../../../components/stock-charts/mini-bars';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { ToOrderRow } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/**
 * «Під замовлення»: what came went out, the stock stays near zero; not counted as slow, short or
 * to buy (spec admin/reports/003 R-30).
 */
export function ToOrderTable({ rows, year }: { rows: readonly ToOrderRow[]; year: number }) {
  const colors = useChartColors();
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Розхід по місяцях</TableCell>
            <TableCell align="right">Розхід за {year}, шт</TableCell>
            <TableCell align="right">Місяців з рухом</TableCell>
            <TableCell align="right">Оборот {year}</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.code}>
              <TableCell>
                <StockProductCell code={row.code} group={row.group} name={row.name} />
              </TableCell>
              <TableCell>
                <MiniBars
                  colorOf={() => colors.line}
                  emptyColor={colors.track}
                  label={`Розхід «${row.name}» по місяцях`}
                  values={row.outgoing}
                  width={150}
                />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatPieces(row.outgoingTotal)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {row.activeMonths} з {row.storedMonths}
              </TableCell>
              <TableCell align="right" sx={{ ...numberCell, color: 'info.main', fontWeight: 700 }}>
                {formatDollars(row.dollars)}
              </TableCell>
              <TableCell>
                <ToneChip label="прихід = розхід" tone="info" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
