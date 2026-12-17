import { insightDefaultPageSize, insightPageSizes } from '@admin/reports/model';
import {
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { SalesMonthRow } from './sales-month-row';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { SalesMonth } from '@admin/reports/model';

interface SalesMonthsTableProps {
  months: readonly SalesMonth[];
  matchingHref: string;
}

/** «Що завантажилось по місяцях» of «Продажі», newest first, paged (spec admin/reports/003 R-36). */
export function SalesMonthsTable({ matchingHref, months }: SalesMonthsTableProps) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<number>(insightDefaultPageSize);
  if (months.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще немає жодного місяця. Завантажте файл «Sale Kedr».
      </Typography>
    );
  const sorted = [...months].sort((a, b) => b.month.localeCompare(a.month));
  const shown = Math.min(page, Math.ceil(sorted.length / pageSize) - 1);
  const visible = sorted.slice(shown * pageSize, (shown + 1) * pageSize);
  return (
    <Stack spacing={1}>
      <ReportTableContainer>
        <Table size="small" stickyHeader sx={{ minWidth: 760 }}>
          <TableHead>
            <TableRow>
              <TableCell>Місяць</TableCell>
              <TableCell>Стан</TableCell>
              <TableCell align="right">Рядків</TableCell>
              <TableCell align="right">Покупців</TableCell>
              <TableCell align="right">Продано, шт</TableCell>
              <TableCell align="right">Оборот</TableCell>
              <TableCell>Назви</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((month) => (
              <SalesMonthRow key={month.month} matchingHref={matchingHref} month={month} />
            ))}
          </TableBody>
        </Table>
      </ReportTableContainer>
      <TablePagination
        component="div"
        count={sorted.length}
        onPageChange={(_event, value) => setPage(value)}
        onRowsPerPageChange={(event) => {
          setPageSize(Number(event.target.value));
          setPage(0);
        }}
        page={shown}
        rowsPerPage={pageSize}
        rowsPerPageOptions={[...insightPageSizes]}
      />
    </Stack>
  );
}
