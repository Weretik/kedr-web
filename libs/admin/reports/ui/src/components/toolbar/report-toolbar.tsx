import { Box, Paper } from '@mui/material';

import type { ReactNode } from 'react';

interface ReportToolbarProps {
  /** The controls, always in one order: period → «Товари | Покупці» → search → «Ще». */
  children: ReactNode;
  /** The green plate on the right: what the page compares. */
  plate?: ReactNode;
  label?: string;
}

/**
 * One panel under the title on every «Аналіз» page (owner 2026-12-17: switches in one place).
 * Nothing that changes the report sits lower, above a table.
 */
export function ReportToolbar({
  children,
  label = 'Налаштування звіту',
  plate,
}: ReportToolbarProps) {
  return (
    <Paper
      aria-label={label}
      component="section"
      sx={{
        alignItems: 'center',
        borderRadius: 4,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1.5,
        px: 2,
        py: 1.5,
      }}
    >
      {children}
      {plate ? <Box sx={{ ml: 'auto' }}>{plate}</Box> : null}
    </Paper>
  );
}
