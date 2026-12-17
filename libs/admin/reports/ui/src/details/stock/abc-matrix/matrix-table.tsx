import { formatDollars, formatPieces, matrixRowAdvice, stabilityTexts } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { MiniBars } from '../../../components/stock-charts/mini-bars';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { UsualCell } from '../../../tables/cells/usual-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { MatrixRow } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

interface MatrixTableProps {
  rows: readonly MatrixRow[];
  /** «Продажі 2025 | 2026». */
  salesLabel: string;
  onOpen: (row: MatrixRow) => void;
}

/** The products of the chosen cell with their 24 months and what to do (spec R-35). */
export function MatrixTable({ onOpen, rows, salesLabel }: MatrixTableProps) {
  const colors = useChartColors();
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Нічого не знайдено.
      </Typography>
    );
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Клас</TableCell>
            <TableCell align="right">Оборот за 12 міс</TableCell>
            <TableCell align="right">Шт/міс</TableCell>
            <TableCell>{salesLabel}</TableCell>
            <TableCell align="right">Залишок</TableCell>
            <TableCell>Що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const advice = matrixRowAdvice(row);
            return (
              <TableRow hover key={row.code} onClick={() => onOpen(row)} sx={{ cursor: 'pointer' }}>
                <TableCell>
                  <StockProductCell code={row.code} group={row.group} name={row.name} />
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <ToneChip label={`${row.class} · ${stabilityTexts[row.stability].short}`} />
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
                  {formatDollars(row.turnover)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  <UsualCell
                    mean={String(Math.round(row.average))}
                    median={String(Math.round(row.median))}
                  />
                </TableCell>
                <TableCell>
                  <MiniBars
                    colorOf={() => colors.main}
                    emptyColor={colors.track}
                    label={`Продажі ${row.name} ${salesLabel}`}
                    separatorAt={12}
                    values={row.sales}
                  />
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatPieces(row.stock)}
                </TableCell>
                <TableCell>
                  <ToneChip label={advice.label} tone={advice.tone} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
