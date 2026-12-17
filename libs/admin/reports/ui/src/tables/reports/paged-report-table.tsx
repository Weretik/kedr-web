import { insightDefaultPageSize, insightPageSizes } from '@admin/reports/model';
import { Stack, Table, TableBody, TableHead, TablePagination, TableRow } from '@mui/material';
import { useState } from 'react';

import { ReportTableContainer } from './report-table-container';

import type { ReactNode } from 'react';

interface PagedReportTableProps<T> {
  /** The header cells. */
  head: ReactNode;
  rows: readonly T[];
  /** One row, or a row with its opening row, of an item. */
  renderRow: (item: T, index: number) => ReactNode;
  minWidth?: number;
}

/** A report table in its scrolling card with «Рядків на сторінці» paging (owner 2026-12-17). */
export function PagedReportTable<T>({
  head,
  minWidth = 760,
  renderRow,
  rows,
}: PagedReportTableProps<T>) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<number>(insightDefaultPageSize);
  const shown = Math.max(0, Math.min(page, Math.ceil(rows.length / pageSize) - 1));
  const start = shown * pageSize;
  return (
    <Stack spacing={1}>
      <ReportTableContainer>
        <Table size="small" stickyHeader sx={{ minWidth }}>
          <TableHead>
            <TableRow>{head}</TableRow>
          </TableHead>
          <TableBody>
            {rows
              .slice(start, start + pageSize)
              .map((item, index) => renderRow(item, start + index))}
          </TableBody>
        </Table>
      </ReportTableContainer>
      <TablePagination
        component="div"
        count={rows.length}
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
