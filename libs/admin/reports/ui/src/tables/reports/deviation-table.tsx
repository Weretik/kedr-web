import {
  formatDeviationDifference,
  formatDeviationValue,
  formatPercent,
} from '@admin/reports/model';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import {
  Button,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { ReportTableContainer } from './report-table-container';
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
  /** Rows shown before «Показати всі» (owner: 10 rows, no inner scroll). */
  initialRows?: number;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One tab of «Провисання» for products or buyers: compact rows, so two tables fit side by side. */
export function DeviationTable({
  emptyText,
  initialRows = 10,
  measure,
  monthTitle,
  onShowChart,
  rows,
  subject,
}: DeviationTableProps) {
  const [showAll, setShowAll] = useState(false);
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );
  const visible = showAll ? rows : rows.slice(0, initialRows);

  return (
    <Stack spacing={1}>
      {/* No inner scroll (owner): the theme caps tables at the viewport height. */}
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
      {rows.length > initialRows ? (
        <Button onClick={() => setShowAll((value) => !value)} sx={{ alignSelf: 'flex-start' }}>
          {showAll ? 'Згорнути' : `Показати всі ${rows.length}`}
        </Button>
      ) : null}
    </Stack>
  );
}
