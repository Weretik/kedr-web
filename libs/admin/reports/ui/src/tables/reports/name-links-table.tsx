import { notInAdminLabel } from '@admin/reports/model';
import { RowEditAction } from '@admin/shared/ui';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { ReportTableContainer } from './report-table-container';

import type { NameLinkKind, NameLinkRow } from '@admin/reports/model';

interface NameLinksTableProps {
  kind: NameLinkKind;
  rows: readonly NameLinkRow[];
  onLink: (row: NameLinkRow) => void;
}

/** Report names and what they are linked to; «Звʼязати» opens the side panel. */
export function NameLinksTable({ kind, onLink, rows }: NameLinksTableProps) {
  const target = kind === 'product' ? 'Товар в адмінці' : 'Клієнт в адмінці';

  return (
    <ReportTableContainer>
      <Table size="small" sx={{ minWidth: 640 }}>
        <TableHead>
          <TableRow>
            <TableCell>Назва у звіті 1С</TableCell>
            <TableCell align="right">Рядків</TableCell>
            <TableCell>{target}</TableCell>
            <TableCell align="right">Дії</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell sx={{ overflowWrap: 'anywhere' }}>{row.name}</TableCell>
              <TableCell align="right" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                {row.lines}
              </TableCell>
              <TableCell>
                {row.targetCode ? (
                  <Typography variant="body2">
                    {row.targetName} · {row.targetCode}
                  </Typography>
                ) : row.notInAdmin ? (
                  <Typography color="text.secondary" variant="body2">
                    {notInAdminLabel}
                  </Typography>
                ) : (
                  <Typography color="warning.main" variant="body2">
                    Не звʼязано
                  </Typography>
                )}
              </TableCell>
              <TableCell align="right">
                <RowEditAction
                  label={`Звʼязати «${row.name}»`}
                  onEdit={() => onLink(row)}
                  title="Звʼязати"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
