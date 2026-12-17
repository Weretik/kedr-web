import { formatDollars, formatPercent, formatSignedDollars } from '@admin/reports/model';
import { Chip, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

import { PairedMonthBars } from './paired-month-bars';
import { ChartButton } from '../../../components/cards/chart-button';
import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';

import type { DeviationSubject, YearOverYearRow } from '@admin/reports/model';

interface YearOverYearTableProps {
  rows: readonly YearOverYearRow[];
  subject: DeviationSubject;
  year: number;
  onShowChart: (row: YearOverYearRow) => void;
}

const number = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** «Рік до року» rows: months as paired bars, last year, this year, the difference (R-19). */
export function YearOverYearTable({ onShowChart, rows, subject, year }: YearOverYearTableProps) {
  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>{subject === 'products' ? 'Товар' : 'Покупець'}</TableCell>
            <TableCell>По місяцях</TableCell>
            <TableCell align="right">{year - 1}, $</TableCell>
            <TableCell align="right">{year}, $</TableCell>
            <TableCell align="right">Різниця, $</TableCell>
            <TableCell align="right">Різниця</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const tone = row.difference > 0 ? 'success' : row.difference < 0 ? 'error' : 'default';
            return (
              <TableRow hover key={row.key}>
                <TableCell>
                  <ProductNameCell
                    code={row.code}
                    missingText={subject === 'buyers' ? 'Немає на сайті' : undefined}
                    name={row.name}
                  />
                </TableCell>
                <TableCell>
                  <PairedMonthBars label={`${row.name} по місяцях`} months={row.months} />
                </TableCell>
                <TableCell align="right" sx={number}>
                  {formatDollars(row.base)}
                </TableCell>
                <TableCell align="right" sx={number}>
                  {formatDollars(row.current)}
                </TableCell>
                <TableCell
                  align="right"
                  sx={{
                    ...number,
                    color: tone === 'default' ? 'text.primary' : `${tone}.main`,
                    fontWeight: 700,
                  }}
                >
                  {formatSignedDollars(row.difference)}
                </TableCell>
                <TableCell align="right">
                  {row.percent === null ? null : (
                    <Chip
                      color={tone}
                      label={formatPercent(row.percent)}
                      size="small"
                      variant="outlined"
                    />
                  )}
                </TableCell>
                <TableCell align="right">
                  <ChartButton name={row.name} onClick={() => onShowChart(row)} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
