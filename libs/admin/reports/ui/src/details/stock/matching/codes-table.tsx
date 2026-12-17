import { formatPieces, formatSalesMonth } from '@admin/reports/model';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { StockProductCell } from '../../../tables/stock-product-cell';

import type { CodeWithoutProduct } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Movement codes that «Каталог → Товари» does not know; the newest three blink (R-37). */
export function CodesTable({
  blinkCount = 3,
  rows,
}: {
  rows: readonly CodeWithoutProduct[];
  /** How many of the first rows blink: 3 on the first page, none further. */
  blinkCount?: number;
}) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Нічого не знайдено.
      </Typography>
    );
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар з руху</TableCell>
            <TableCell>Вперше з’явився</TableCell>
            <TableCell align="right">Залишок</TableCell>
            <TableCell>Стан</TableCell>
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
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
