import { formatDollars, formatMonthName } from '@admin/reports/model';
import { Chip, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { StoppedProduct } from '@admin/reports/model';

/** «Перестав брати»: when the buyer took the product last (red) and how much a month it was. */
export function StoppedTable({ rows }: { rows: readonly StoppedProduct[] }) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Нічого не перестав брати.
      </Typography>
    );

  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Востаннє</TableCell>
            <TableCell align="right">Брав на місяць</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell>
                <ProductNameCell code={row.code} minWidth={160} name={row.name} />
              </TableCell>
              <TableCell>
                <Chip
                  color="error"
                  label={`${formatMonthName(row.lastMonth)} ${row.lastMonth.slice(0, 4)}`}
                  size="small"
                  variant="outlined"
                />
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
              >
                {formatDollars(row.perMonth)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
