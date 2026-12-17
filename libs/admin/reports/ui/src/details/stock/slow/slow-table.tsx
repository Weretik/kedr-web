import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { SlowTableRow } from './slow-table-row';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { SlowMode, SlowRow } from '@admin/reports/model';

interface SlowTableProps {
  rows: readonly SlowRow[];
  mode: SlowMode;
  chosen: string | null;
  month: string;
  onOpen: (row: SlowRow) => void;
}

/** «Без продажів 3+ місяці»: the dearest first, with the reason (spec admin/reports/003 R-29). */
export function SlowTable({ chosen, mode, month, onOpen, rows }: SlowTableProps) {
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
            <TableCell>Товар</TableCell>
            <TableCell align="right">Залишок, шт</TableCell>
            <TableCell align="right">За ціною продажу</TableCell>
            <TableCell>Останній продаж</TableCell>
            <TableCell>Продажі по місяцях</TableCell>
            <TableCell>Причина · що робити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <SlowTableRow
              key={row.code}
              mode={mode}
              month={month}
              onOpen={onOpen}
              row={row}
              selected={row.code === chosen}
            />
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
