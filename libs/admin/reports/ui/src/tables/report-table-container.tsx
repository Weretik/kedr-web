import { TableContainer } from '@mui/material';

import type { ReactNode } from 'react';

/**
 * Owner rule 2026-12-17: no long tables anywhere. A report table sits in a card under other
 * blocks, so it keeps about ten rows and scrolls inside, with a sticky header.
 */
export const reportTableMaxHeight = 'min(480px, calc(100dvh - 140px))';

export function ReportTableContainer({ children }: { children: ReactNode }) {
  return <TableContainer sx={{ maxHeight: reportTableMaxHeight }}>{children}</TableContainer>;
}
