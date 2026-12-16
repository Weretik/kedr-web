import { formatDollars, formatQuantity } from '@admin/reports/model';
import { TableCell } from '@mui/material';

import type { DeviationMeasure } from '@admin/reports/model';

interface SalesCellProps {
  /** Missing when the product did not sell that month: the cell stays empty. */
  value?: number;
  measure: DeviationMeasure;
  /** «Разом» is bold. */
  strong?: boolean;
}

const numberCell = { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } as const;

/** One number per cell (concept 2026-12-16): dollars, or pieces when «Кількість» is chosen. */
export function SalesCell({ measure, strong = false, value }: SalesCellProps) {
  const text =
    value === undefined
      ? ''
      : measure === 'turnover'
        ? formatDollars(value)
        : formatQuantity(value);
  return (
    <TableCell align="right" sx={{ ...numberCell, fontWeight: strong ? 600 : undefined }}>
      {text}
    </TableCell>
  );
}
