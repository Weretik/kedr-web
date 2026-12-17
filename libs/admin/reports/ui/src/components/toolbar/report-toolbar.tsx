import { Paper, Stack, Typography } from '@mui/material';

import type { ReactNode } from 'react';

interface ReportToolbarProps {
  /** The settings, each its own field directly in the panel: period → «Товари | Покупці» → the rest. */
  children: ReactNode;
  /** One line above the panel: what the page compares, never the chosen dates again. */
  note?: string | null;
  /** The search box, on its own full-width row under the panel. */
  search?: ReactNode;
  label?: string;
}

/**
 * One panel under the title on every «Аналіз» page (owner 2026-12-17: every setting is its own
 * field, no «Ще» menu, no plate repeating the dates, the search separate from the settings).
 */
export function ReportToolbar({
  children,
  label = 'Налаштування звіту',
  note,
  search,
}: ReportToolbarProps) {
  return (
    <Stack spacing={1.5}>
      {note ? (
        <Typography color="text.secondary" variant="body2">
          {note}
        </Typography>
      ) : null}
      <Paper
        aria-label={label}
        component="section"
        sx={{
          alignItems: 'center',
          borderRadius: 2,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
          px: 2,
          py: 1.5,
        }}
      >
        {children}
      </Paper>
      {search ?? null}
    </Stack>
  );
}
