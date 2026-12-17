import { buyBeforeLabel, peakLabel } from '@admin/reports/model';
import { Chip, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { SeasonStrip } from './season-strip';
import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { SeasonalProduct } from '@admin/reports/model';

interface SeasonTableProps {
  rows: readonly SeasonalProduct[];
  /** Products to buy soon: their «Закупити» chip is yellow. */
  soonKeys: ReadonlySet<string>;
  emptyText: string;
  /** The product shown on the right. */
  selected: string | null;
  onSelect: (product: SeasonalProduct) => void;
}

/** The products: name with the peak, the year in twelve squares and until when to buy (variant B). */
export function SeasonTable({ emptyText, onSelect, rows, selected, soonKeys }: SeasonTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );

  return (
    <ReportTableContainer>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            <TableCell>Сезон (січ → гру)</TableCell>
            <TableCell align="right">Закупити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              hover
              key={row.key}
              onClick={() => onSelect(row)}
              selected={row.key === selected}
              sx={{ cursor: 'pointer' }}
            >
              <TableCell>
                <ProductNameCell code={row.code} minWidth={180} name={row.name} />
                <Typography color="text.secondary" variant="caption">
                  пік {peakLabel(row.peakFrom, row.peakTo)}
                </Typography>
              </TableCell>
              <TableCell>
                <SeasonStrip index={row.index} />
              </TableCell>
              <TableCell align="right">
                <Chip
                  color={soonKeys.has(row.key) ? 'warning' : 'default'}
                  label={buyBeforeLabel(row.buyBefore)}
                  size="small"
                  variant="outlined"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
