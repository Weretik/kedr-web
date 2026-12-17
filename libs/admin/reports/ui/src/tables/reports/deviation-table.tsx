import { insightPageSizes } from '@admin/reports/model';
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

import { DeviationTableRow } from './deviation-table-row';
import { ReportTableContainer } from './report-table-container';

import type { DeviationMeasure, DeviationRow, DeviationSubject } from '@admin/reports/model';

interface DeviationTableProps {
  rows: readonly DeviationRow[];
  measure: DeviationMeasure;
  subject: DeviationSubject;
  /** The analysed month, «За листопад»: the column of its sales (owner 2026-12-17, not «Зараз»). */
  monthTitle: string;
  /** Shown instead of an empty table. */
  emptyText: string;
  /** Opens the panel «Графік» of the row. */
  onShowChart: (row: DeviationRow) => void;
}

/** One tab of «Провисання» for products or buyers: compact rows, so two tables fit side by side. */
export function DeviationTable({
  emptyText,
  measure,
  monthTitle,
  onShowChart,
  rows,
  subject,
}: DeviationTableProps) {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState<number>(insightPageSizes[0]);
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );
  const shown = Math.min(page, Math.ceil(rows.length / pageSize) - 1);
  const visible = rows.slice(shown * pageSize, (shown + 1) * pageSize);

  return (
    <Stack spacing={1}>
      {/* About ten rows, then the table scrolls inside; a long list gets pages (owner 2026-12-17). */}
      <ReportTableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>{subject === 'products' ? 'Товар' : 'Покупець'}</TableCell>
              <TableCell align="right">Зазвичай</TableCell>
              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                {monthTitle}
              </TableCell>
              <TableCell align="right">Різниця</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((row) => (
              <DeviationTableRow
                key={row.key}
                measure={measure}
                onShowChart={onShowChart}
                row={row}
                subject={subject}
              />
            ))}
          </TableBody>
        </Table>
      </ReportTableContainer>
      {rows.length > insightPageSizes[0] ? (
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
      ) : null}
    </Stack>
  );
}
