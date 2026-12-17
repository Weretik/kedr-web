import { formatReportPeriod, formatSalesMonth, formatUploadedAt } from '@admin/reports/model';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ReportTableContainer } from '../../tables/reports/report-table-container';

import type { SalesMonth } from '@admin/reports/model';

interface SalesMonthsListProps {
  months: readonly SalesMonth[];
}

/** Stored months, newest first; a month still running is marked, nothing else is. */
export function SalesMonthsList({ months }: SalesMonthsListProps) {
  if (months.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        Ще немає жодного місяця. Завантажте звіт 1С.
      </Typography>
    );

  return (
    <ReportTableContainer>
      <Table size="small" sx={{ minWidth: 640 }}>
        <TableHead>
          <TableRow>
            <TableCell>Місяць</TableCell>
            <TableCell>Період</TableCell>
            <TableCell align="right">Рядків</TableCell>
            <TableCell>Файл</TableCell>
            <TableCell>Завантажено</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {[...months].reverse().map((month) => (
            <TableRow key={month.month}>
              <TableCell sx={{ fontWeight: 600 }}>{formatSalesMonth(month.month)}</TableCell>
              <TableCell>
                {formatReportPeriod(month.periodFrom, month.periodTo)}
                {month.isWholeMonth ? null : (
                  <Typography color="warning.main" component="div" variant="caption">
                    Місяць ще не повний
                  </Typography>
                )}
              </TableCell>
              <TableCell align="right" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                {month.lines}
              </TableCell>
              <TableCell sx={{ overflowWrap: 'anywhere' }}>{month.sourceName}</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                {formatUploadedAt(month.uploadedAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
