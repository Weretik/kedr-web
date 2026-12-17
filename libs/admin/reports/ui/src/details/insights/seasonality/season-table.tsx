import { buyBeforeLabel, peakLabel, seasonMonthLabels } from '@admin/reports/model';
import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { HeatCell } from './heat-cell';
import { ProductNameCell } from '../../../tables/product-name-cell';
import { ReportTableContainer } from '../../../tables/report-table-container';

import type { SeasonalProduct } from '@admin/reports/model';

interface SeasonTableProps {
  rows: readonly SeasonalProduct[];
  /** Products of the «Скоро сезон» banner: their «Закупити» chip is in the warning color. */
  soonKeys: ReadonlySet<string>;
  emptyText: string;
}

/** Every product over the twelve months, its peak and until when to buy (concept 4-season). */
export function SeasonTable({ emptyText, rows, soonKeys }: SeasonTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );

  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Товар</TableCell>
            {seasonMonthLabels.map((label) => (
              <TableCell align="center" key={label} sx={{ px: 0.5 }}>
                {label}
              </TableCell>
            ))}
            <TableCell align="right">Пік</TableCell>
            <TableCell align="right">Закупити</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.key}>
              <TableCell>
                <ProductNameCell code={row.code} minWidth={200} name={row.name} />
              </TableCell>
              {row.index.map((index, month) => (
                <TableCell key={seasonMonthLabels[month]} sx={{ px: 0.5 }}>
                  <HeatCell index={index} month={seasonMonthLabels[month] ?? ''} />
                </TableCell>
              ))}
              <TableCell align="right" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                {peakLabel(row.peakFrom, row.peakTo)}
              </TableCell>
              <TableCell align="right">
                <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
                  <Chip
                    color={soonKeys.has(row.key) ? 'warning' : 'default'}
                    label={buyBeforeLabel(row.buyBefore)}
                    size="small"
                    variant="outlined"
                  />
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
