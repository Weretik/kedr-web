import {
  formatDeviationDifference,
  formatDeviationValue,
  formatPercent,
} from '@admin/reports/model';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import { Button, TableCell, TableRow, Typography } from '@mui/material';

import { ToneChip } from '../../components/cards/tone-chip';
import { ProductNameCell } from '../cells/product-name-cell';
import { UsualCell } from '../cells/usual-cell';

import type { DeviationMeasure, DeviationRow, DeviationSubject } from '@admin/reports/model';

interface DeviationTableRowProps {
  row: DeviationRow;
  measure: DeviationMeasure;
  subject: DeviationSubject;
  onShowChart: (row: DeviationRow) => void;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One row of «Провисання»: name (with «на складі був нуль»), usual, this month, difference, «Графік». */
export function DeviationTableRow({ measure, onShowChart, row, subject }: DeviationTableRowProps) {
  return (
    <TableRow>
      <TableCell>
        <ProductNameCell
          code={row.code}
          minWidth={140}
          missingText={subject === 'products' ? 'Не звʼязано з товаром' : 'Немає на сайті'}
          name={row.name}
        />
        {/* The goods were missing, not the buyers (owner 2026-12-17, spec 001 R-22). */}
        {row.stockOut && row.difference < 0 ? (
          <ToneChip label="на складі був нуль" tone="bad" />
        ) : null}
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        <UsualCell
          mean={formatDeviationValue(row.mean, measure)}
          median={formatDeviationValue(row.usual, measure)}
        />
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        {formatDeviationValue(row.current, measure)}
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        <Typography
          color={
            row.difference < 0 ? 'error.main' : row.difference > 0 ? 'success.main' : 'text.primary'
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
  );
}
