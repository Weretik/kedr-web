import { TableCell, Typography } from '@mui/material';

import { SalesMonthRow } from './sales-month-row';
import { PagedReportTable } from '../../../tables/reports/paged-report-table';

import type { SalesMonth } from '@admin/reports/model';

interface SalesMonthsTableProps {
  months: readonly SalesMonth[];
  matchingHref: string;
}

/** «Що завантажилось по місяцях» of «Продажі», newest first, paged (spec admin/reports/003 R-36). */
export function SalesMonthsTable({ matchingHref, months }: SalesMonthsTableProps) {
  if (months.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще немає жодного місяця. Завантажте файл «Sale Kedr».
      </Typography>
    );
  return (
    <PagedReportTable
      head={
        <>
          <TableCell>Місяць</TableCell>
          <TableCell>Стан</TableCell>
          <TableCell align="right">Рядків</TableCell>
          <TableCell align="right">Покупців</TableCell>
          <TableCell align="right">Продано, шт</TableCell>
          <TableCell align="right">Оборот</TableCell>
          <TableCell>Назви</TableCell>
        </>
      }
      renderRow={(month) => (
        <SalesMonthRow key={month.month} matchingHref={matchingHref} month={month} />
      )}
      rows={[...months].sort((a, b) => b.month.localeCompare(a.month))}
    />
  );
}
