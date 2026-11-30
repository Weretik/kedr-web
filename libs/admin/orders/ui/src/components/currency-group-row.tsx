import { positionsLabel } from '@admin/orders/model';
import { formatMoney } from '@admin/shared/money';
import { CurrencyPill } from '@admin/shared/ui';
import { Box, TableCell, TableRow } from '@mui/material';

import type { CurrencyGroup, CurrencyLine } from '@admin/orders/model';

interface LabelProps {
  group: CurrencyGroup<CurrencyLine>;
  /** The price types of the group («*ОПТ $» or «*ОПТ $ — 2, РОЗНИЦА $ — 1»); null hides it. */
  priceTypes?: string | null;
}

const groupTotal = (group: CurrencyGroup<CurrencyLine>) =>
  group.currency && group.total !== null ? formatMoney(group.total, group.currency) : '';

/** The currency (or «Без ціни»), how many lines, and the price types that priced them. */
function GroupLabel({ group, priceTypes }: LabelProps) {
  return (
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
        {priceTypes && (group.currency ? ` · ${priceTypes}` : ` · немає ціни в ${priceTypes}`)}
      </Box>
    </Box>
  );
}

/** Header row of one currency group in a table, with the group's own total. */
export function CurrencyGroupRow({ columns, ...label }: LabelProps & { columns: number }) {
  return (
    <TableRow sx={{ bgcolor: 'action.hover' }}>
      <TableCell colSpan={columns - 2}>
        <GroupLabel {...label} />
      </TableCell>
      <TableCell
        align="right"
        colSpan={2}
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
      >
        {groupTotal(label.group)}
      </TableCell>
    </TableRow>
  );
}

/** The same header above a list of line cards (narrow screens). */
export function CurrencyGroupHeading(label: LabelProps) {
  return (
    <Box
      sx={{
        alignItems: 'center',
        bgcolor: 'action.hover',
        borderRadius: 1,
        display: 'flex',
        gap: 1,
        justifyContent: 'space-between',
        px: 1.5,
        py: 1,
      }}
    >
      <GroupLabel {...label} />
      <Box sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700, whiteSpace: 'nowrap' }}>
        {groupTotal(label.group)}
      </Box>
    </Box>
  );
}
