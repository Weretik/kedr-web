import {
  formatDollars,
  formatQuantity,
  formatSalesMonth,
  namesWithoutCodeText,
} from '@admin/reports/model';
import { Button, Stack, TableCell, TableRow, Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';

import type { SalesMonth } from '@admin/reports/model';

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One stored sales month: state, totals in USD only, and its names without a pair (R-36). */
export function SalesMonthRow({
  matchingHref,
  month,
}: {
  month: SalesMonth;
  matchingHref: string;
}) {
  return (
    <TableRow>
      <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
        {formatSalesMonth(month.month)}
        {month.isWholeMonth ? null : (
          <Typography color="text.secondary" component="div" variant="caption">
            по {month.periodTo.slice(8, 10)}.{month.periodTo.slice(5, 7)}
          </Typography>
        )}
      </TableCell>
      <TableCell>
        {month.isWholeMonth ? (
          <ToneChip label="Завантажено" tone="good" />
        ) : (
          <ToneChip label="Неповний місяць" tone="warn" />
        )}
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        {formatQuantity(month.lines)}
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        {formatQuantity(month.buyers)}
      </TableCell>
      <TableCell align="right" sx={numberCell}>
        {formatQuantity(month.quantity)}
      </TableCell>
      <TableCell align="right" sx={{ ...numberCell, fontWeight: 700 }}>
        {formatDollars(month.dollars)}
      </TableCell>
      <TableCell>
        {month.namesWithoutCode > 0 ? (
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <ToneChip blink label={namesWithoutCodeText(month.namesWithoutCode)} tone="bad" />
            <Button href={matchingHref} size="small" variant="outlined">
              Зіставити →
            </Button>
          </Stack>
        ) : (
          <Typography color="text.secondary" variant="body2">
            усі знайдені
          </Typography>
        )}
      </TableCell>
    </TableRow>
  );
}
