import {
  formatDeviationDifference,
  formatDeviationValue,
  formatPercent,
} from '@admin/reports/model';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';

import { ProductNameCell } from './product-name-cell';

import type { DeviationMeasure, DeviationRow } from '@admin/reports/model';

interface DeviationTableProps {
  rows: readonly DeviationRow[];
  measure: DeviationMeasure;
  /** Shown instead of an empty table. */
  emptyText: string;
  /** Opens the month chart of the row's product. */
  onShowChart: (row: DeviationRow) => void;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Products of one section: «Зазвичай», «Цього місяця» and «Різниця» (spec reports/001 R-6). */
export function DeviationTable({ emptyText, measure, onShowChart, rows }: DeviationTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );

  return (
    <TableContainer>
      <Table size="small" sx={{ minWidth: 780 }}>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell align="right">Зазвичай</TableCell>
            <TableCell align="right">Цього місяця</TableCell>
            <TableCell align="right">Різниця</TableCell>
            <TableCell align="right">%</TableCell>
            <TableCell align="right">Місяців з продажами</TableCell>
            <TableCell align="right">Графік</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={`${row.productKey}|${row.currency ?? ''}`}>
              <TableCell>
                <ProductNameCell code={row.productCode} name={row.productName} />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatDeviationValue(row.usual, row, measure)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatDeviationValue(row.current, row, measure)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatDeviationDifference(row, measure)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatPercent(row.differencePercent)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {row.monthsSold}
              </TableCell>
              <TableCell align="right">
                <Tooltip title="Графік по місяцях">
                  <IconButton
                    aria-label={`Графік «${row.productName}»`}
                    onClick={() => onShowChart(row)}
                    size="small"
                  >
                    <BarChartOutlinedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
