import { positionsLabel } from '@admin/orders/model';
import { formatMoney } from '@admin/shared/money';
import { CurrencyPill } from '@admin/shared/ui';
import { Box, TableCell, TableRow } from '@mui/material';

import type { CurrencyGroup, CurrencyLine } from '@admin/orders/model';

interface Props {
  group: CurrencyGroup<CurrencyLine>;
  columns: number;
}

/** Header row of one currency group: the currency, how many lines, and the group's own total. */
export function CurrencyGroupRow({ group, columns }: Props) {
  return (
    <TableRow sx={{ bgcolor: 'action.hover' }}>
      <TableCell colSpan={columns - 2}>
        <Box sx={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {group.currency ? (
            <CurrencyPill currency={group.currency} named />
          ) : (
            <Box component="span" sx={{ color: 'error.main', fontWeight: 700 }}>
              Без ціни
            </Box>
          )}
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {` · ${positionsLabel(group.lines.length)}`}
          </Box>
        </Box>
      </TableCell>
      <TableCell
        align="right"
        colSpan={2}
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
      >
        {group.currency && group.total !== null ? formatMoney(group.total, group.currency) : ''}
      </TableCell>
    </TableRow>
  );
}
