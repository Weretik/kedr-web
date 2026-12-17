import { formatPieces, formatSalesMonth } from '@admin/reports/model';
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { StockProductCell } from '../../../tables/cells/stock-product-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { CodeWithoutProduct } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

interface CodesTableProps {
  rows: readonly CodeWithoutProduct[];
  /** «Не потрібен»: the code leaves the list (stands, catalogs). */
  onHide: (row: CodeWithoutProduct) => void;
  /** A code is being hidden: the buttons wait (idempotency rules, pending lock). */
  pending: boolean;
  /** How many of the first rows blink: 3 on the first page, none further. */
  blinkCount?: number;
}

/** Movement codes that «Каталог → Товари» does not know; the newest three blink (R-37). */
export function CodesTable({ blinkCount = 3, onHide, pending, rows }: CodesTableProps) {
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
            <TableCell>Товар з руху</TableCell>
            <TableCell>Вперше з’явився</TableCell>
            <TableCell align="right">Залишок</TableCell>
            <TableCell>Стан</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={row.code}>
              <TableCell>
                <StockProductCell code={row.code} group={row.group} name={row.name} />
              </TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {formatSalesMonth(row.firstMonth)}
              </TableCell>
              <TableCell align="right" sx={numberCell}>
                {formatPieces(row.stock)}
              </TableCell>
              <TableCell>
                <ToneChip blink={index < blinkCount} label="Немає в адмінці" tone="bad" />
              </TableCell>
              <TableCell align="right">
                <Button color="inherit" disabled={pending} onClick={() => onHide(row)} size="small">
                  Не потрібен
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
