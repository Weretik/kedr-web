import {
  discrepancyCells,
  discrepancyReason,
  formatDollars,
  shortMonth,
} from '@admin/reports/model';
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

import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { DiscrepancyRow, DiscrepancyTone } from '@admin/reports/model';

interface DiscrepancyTableProps {
  rows: readonly DiscrepancyRow[];
  /** The months of the period, oldest first. */
  months: readonly string[];
  onOpen: (row: DiscrepancyRow) => void;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

const cellColor: Record<DiscrepancyTone, { bgcolor?: string; color: string }> = {
  big: { bgcolor: 'error.main', color: 'error.contrastText' },
  more: { color: 'error.main' },
  less: { color: 'info.main' },
  none: { color: 'text.disabled' },
};

/** Outgoing against sold per product: a cell per month and the likely reason (R-33). */
export function DiscrepancyTable({ months, onOpen, rows }: DiscrepancyTableProps) {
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
            <TableCell align="right">Розхід, шт</TableCell>
            <TableCell align="right">Продано, шт</TableCell>
            <TableCell align="right">Різниця</TableCell>
            <TableCell>По місяцях</TableCell>
            <TableCell>Можлива причина</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow hover key={row.code} onClick={() => onOpen(row)} sx={{ cursor: 'pointer' }}>
              <TableCell>
                <StockProductCell code={row.code} group={row.group} name={row.name} />
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {row.outgoing}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {row.sold}
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  ...numberCell,
                  color: row.difference < 0 ? 'info.main' : 'error.main',
                  fontWeight: 700,
                }}
              >
                {row.difference > 0 ? `+${row.difference}` : `−${-row.difference}`}
                <Typography color="text.secondary" component="div" variant="caption">
                  {formatDollars(row.dollars)}
                </Typography>
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={0.25}>
                  {discrepancyCells(row, months).map((cell) => (
                    <Box
                      key={cell.month}
                      sx={{
                        ...cellColor[cell.tone],
                        borderRadius: 0.5,
                        fontSize: 11,
                        fontWeight: 700,
                        minWidth: 26,
                        px: 0.25,
                        textAlign: 'center',
                      }}
                      title={shortMonth(cell.month)}
                    >
                      {cell.label}
                    </Box>
                  ))}
                </Stack>
              </TableCell>
              <TableCell sx={{ maxWidth: 280 }}>
                <Typography variant="body2">{discrepancyReason(row)}</Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
