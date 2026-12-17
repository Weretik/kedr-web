import { abcClassChange, formatDollars, formatShare } from '@admin/reports/model';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import {
  Button,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { AbcClassBadge } from './abc-class-badge';
import { ProductNameCell } from '../../../tables/cells/product-name-cell';
import { ReportTableContainer } from '../../../tables/reports/report-table-container';
import { ShareBar } from '../abc-charts/share-bar';

import type { AbcRow, AbcSubject } from '@admin/reports/model';

interface AbcTableProps {
  rows: readonly AbcRow[];
  subject: AbcSubject;
  emptyText: string;
  /** Opens the panel «Графік» of the row. */
  onShowChart: (row: AbcRow) => void;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** The rows of the chosen class (concept 2-abc); «Торік» shows only a change of class. */
export function AbcTable({ emptyText, onShowChart, rows, subject }: AbcTableProps) {
  if (rows.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        {emptyText}
      </Typography>
    );
  const largest = Math.max(...rows.map((row) => row.share)) || 1;

  return (
    <ReportTableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>{subject === 'products' ? 'Товар' : 'Покупець'}</TableCell>
            <TableCell>Клас</TableCell>
            <TableCell align="right">Оборот, $</TableCell>
            <TableCell>Частка</TableCell>
            <TableCell align="right">Накопичено</TableCell>
            <TableCell align="center">Торік</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => {
            const change = abcClassChange(row.class, row.lastYearClass);
            return (
              <TableRow key={row.key}>
                <TableCell sx={numberCell}>{row.rank}</TableCell>
                <TableCell>
                  <ProductNameCell
                    code={row.code}
                    missingText={
                      subject === 'products' ? 'Не звʼязано з товаром' : 'Немає на сайті'
                    }
                    name={row.name}
                  />
                </TableCell>
                <TableCell>
                  <AbcClassBadge value={row.class} />
                </TableCell>
                <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
                  {formatDollars(row.turnover)}
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <ShareBar percent={(row.share / largest) * 100} width={96} />
                    <Typography sx={numberCell} variant="body2">
                      {formatShare(row.share)}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell align="right" sx={numberCell}>
                  {formatShare(Math.round(row.cumulativeShare))}
                </TableCell>
                <TableCell align="center">
                  {change ? (
                    <Chip
                      color={row.class < (row.lastYearClass ?? 'C') ? 'success' : 'default'}
                      label={change}
                      size="small"
                      variant="outlined"
                    />
                  ) : null}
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
            );
          })}
        </TableBody>
      </Table>
    </ReportTableContainer>
  );
}
