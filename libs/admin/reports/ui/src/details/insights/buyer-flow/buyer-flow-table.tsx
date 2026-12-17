import { formatDollars, formatShortMonth } from '@admin/reports/model';
import { Chip, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

import { ChartButton } from '../../../components/cards/chart-button';
import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { BuyerFlowGroup, BuyerFlowRow } from '@admin/reports/model';

interface BuyerFlowTableProps {
  rows: readonly BuyerFlowRow[];
  group: BuyerFlowGroup;
  onShowChart: (row: BuyerFlowRow) => void;
}

const number = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** The buyers of the chosen card (R-20): last purchase, dollars, months bought, top product. */
export function BuyerFlowTable({ group, onShowChart, rows }: BuyerFlowTableProps) {
  const isLost = group === 'lost';

  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Покупець</TableCell>
            <TableCell>Остання покупка</TableCell>
            <TableCell align="right">{isLost ? 'Брав за рік до, $' : 'Оборот, $'}</TableCell>
            <TableCell align="right">Місяців з покупками</TableCell>
            <TableCell>Брав найбільше</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow hover key={row.key}>
              <TableCell>
                <ProductNameCell code={row.code} missingText="Немає на сайті" name={row.name} />
              </TableCell>
              <TableCell>
                {isLost ? (
                  <Chip
                    color="error"
                    label={formatShortMonth(row.lastMonth)}
                    size="small"
                    variant="outlined"
                  />
                ) : (
                  formatShortMonth(row.lastMonth)
                )}
              </TableCell>
              <TableCell align="right" sx={{ ...number, fontWeight: 700 }}>
                {formatDollars(row.turnover)}
              </TableCell>
              <TableCell align="right" sx={number}>
                {row.monthsBought} з 12
              </TableCell>
              <TableCell sx={{ maxWidth: 260 }}>{row.topProduct ?? '—'}</TableCell>
              <TableCell align="right">
                <ChartButton name={row.name} onClick={() => onShowChart(row)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
