import { TableCell, Typography } from '@mui/material';

import { StockMonthRow } from './stock-month-row';
import { PagedReportTable } from '../../../tables/reports/paged-report-table';

import type { StockMonth } from '@admin/reports/model';

/**
 * «Що завантажилось по місяцях» of «Рух товарів», newest first and paged as «Продажі»; problems
 * are red and blink (spec admin/reports/003 R-36).
 */
export function StockMonthsTable({ months }: { months: readonly StockMonth[] }) {
  if (months.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще немає жодного місяця. Завантажте файл «Рух товарів».
      </Typography>
    );
  const sorted = [...months].sort((a, b) => b.month.localeCompare(a.month));
  return (
    <PagedReportTable
      head={
        <>
          <TableCell>Місяць</TableCell>
          <TableCell>Стан</TableCell>
          <TableCell align="right">Товарів</TableCell>
          <TableCell align="right">Прихід, шт</TableCell>
          <TableCell align="right">Розхід, шт</TableCell>
          <TableCell align="right">Залишок</TableCell>
          <TableCell>Від’ємні</TableCell>
          <TableCell>Початок = кінець мин.</TableCell>
        </>
      }
      renderRow={(month, index) => (
        <StockMonthRow
          key={month.month}
          month={month}
          previous={sorted[index + 1]?.month ?? null}
        />
      )}
      rows={sorted}
    />
  );
}
