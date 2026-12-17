import {
  formatDeviationDifference,
  formatDeviationValue,
  formatPercent,
  insightPageSizes,
} from '@admin/reports/model';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import {
  Button,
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

import { ReportTableContainer } from './report-table-container';
import { ToneChip } from '../../components/cards/tone-chip';
import { ProductNameCell } from '../cells/product-name-cell';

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

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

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
              <TableRow key={row.key}>
                <TableCell>
                  <ProductNameCell
                    code={row.code}
                    minWidth={140}
                    missingText={
                      subject === 'products' ? 'Не звʼязано з товаром' : 'Немає на сайті'
                    }
                    name={row.name}
                  />
                  {/* The goods were missing, not the buyers (owner 2026-12-17, spec 001 R-22). */}
                  {row.stockOut && row.difference < 0 ? (
                    <ToneChip label="на складі був нуль" tone="bad" />
                  ) : null}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatDeviationValue(row.usual, measure)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatDeviationValue(row.current, measure)}
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  <Typography
                    color={
                      row.difference < 0
                        ? 'error.main'
                        : row.difference > 0
                          ? 'success.main'
                          : 'text.primary'
                    }
                    sx={{ fontWeight: 700 }}
                    variant="body2"
                  >
                    {formatDeviationDifference(row.difference, measure)}
                  </Typography>
                  {row.differencePercent === null ? null : (
                    <Typography color="text.secondary" variant="caption">
                      {formatPercent(row.differencePercent)}
                    </Typography>
                  )}
                </TableCell>
                <TableCell align="right">
                  <Button
                    aria-label={`Графік «${row.name}»`}
                    onClick={() => onShowChart(row)}
                    size="small"
                    startIcon={<BarChartOutlinedIcon fontSize="small" />}
                  >
                    Графік
                  </Button>
                </TableCell>
              </TableRow>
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
