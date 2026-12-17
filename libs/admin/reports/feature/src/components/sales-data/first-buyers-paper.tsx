import { salesBuyersLimit } from '@admin/reports/model';
import { Paper, Typography } from '@mui/material';

import type { PaperProps } from '@mui/material';

/** The list holds only the first names: say so, the search finds the others (owner 2026-12-17). */
export function FirstBuyersPaper({ children, ...rest }: PaperProps) {
  return (
    <Paper {...rest}>
      {children}
      <Typography
        color="textSecondary"
        component="div"
        sx={{ borderTop: 1, borderColor: 'divider', px: 2, py: 1 }}
        variant="caption"
      >
        Показано перші {salesBuyersLimit}. Почніть вводити назву, щоб знайти інших.
      </Typography>
    </Paper>
  );
}
