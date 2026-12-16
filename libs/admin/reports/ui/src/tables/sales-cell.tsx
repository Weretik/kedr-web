import { formatAmounts, formatQuantity } from '@admin/reports/model';
import { TableCell, Typography } from '@mui/material';

import type { CurrencyAmount } from '@admin/reports/model';

interface SalesCellProps {
  /** Missing when the product did not sell that month: the cell stays empty. */
  quantity?: number;
  turnover?: readonly CurrencyAmount[];
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** Quantity over turnover per currency in one month or in «Разом». */
export function SalesCell({ quantity, turnover = [] }: SalesCellProps) {
  if (quantity === undefined) return <TableCell align="right" sx={numberCell} />;
  return (
    <TableCell align="right" sx={numberCell}>
      <Typography variant="body2">{formatQuantity(quantity)}</Typography>
      <Typography color="text.secondary" variant="caption">
        {formatAmounts(turnover)}
      </Typography>
    </TableCell>
  );
}
