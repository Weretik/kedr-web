import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { StockMonthRow } from './stock-month-row';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { StockMonth } from '@admin/reports/model';

/** «Що завантажилось по місяцях», oldest first; problems are red and blink (spec R-36). */
export function StockMonthsTable({ months }: { months: readonly StockMonth[] }) {
  if (months.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще немає жодного місяця. Завантажте файл «Рух товарів».
      </Typography>
    );
  return (
    <ReportTableContainer>
      <Table size="small" sx={{ minWidth: 760 }}>
        <TableHead>
          <TableRow>
            <TableCell>Місяць</TableCell>
            <TableCell align="right">Товарів</TableCell>
            <TableCell align="right">Прихід, шт</TableCell>
            <TableCell align="right">Розхід, шт</TableCell>
            <TableCell align="right">Залишок на кінець</TableCell>
            <TableCell align="right">Нових кодів</TableCell>
            <TableCell>Від’ємні рядки</TableCell>
            <TableCell>Початок місяця</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {months.map((month, index) => (
            <StockMonthRow
              key={month.month}
              month={month}
              previous={months[index - 1]?.month ?? null}
            />
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
