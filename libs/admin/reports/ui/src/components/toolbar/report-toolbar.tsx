import { Box, Paper, Stack, Typography } from '@mui/material';
import { use } from 'react';
import { createPortal } from 'react-dom';

import { ReportPanelSlotContext } from '../section/report-panel-slot';

import type { ReactNode } from 'react';

interface ReportToolbarProps {
  /** The settings, each its own field directly in the panel: period → «Товари | Покупці» → the rest. */
  children: ReactNode;
  /** One line by the panel: what the page compares, never the chosen dates again. */
  note?: string | null;
  /** The search box, on its own full-width row under the panel. */
  search?: ReactNode;
  label?: string;
}

const panelSx = {
  alignItems: 'center',
  display: 'flex',
  flexWrap: 'wrap',
  gap: 1.5,
  px: 2,
  py: 1.5,
} as const;

/**
 * One panel on every «Звіти» page (owner 2026-12-17: every setting is its own field, no «Ще» menu,
 * no plate repeating the dates, the search separate from the settings). Inside a section it shares
 * the card with the tabs (owner 2026-12-25), so only the note and the search stay in the page.
 */
export function ReportToolbar({
  children,
  label = 'Налаштування звіту',
  note,
  search,
}: ReportToolbarProps) {
  const slot = use(ReportPanelSlotContext);
  const isInSection = slot !== undefined;
  const panel = isInSection ? (
    slot &&
    createPortal(
      <Box
        aria-label={label}
        component="section"
        sx={{ ...panelSx, borderColor: 'divider', borderTop: 1, px: { xs: 2, sm: 3 } }}
      >
        {children}
      </Box>,
      slot,
    )
  ) : (
    <Paper aria-label={label} component="section" sx={{ ...panelSx, borderRadius: 2 }}>
      {children}
    </Paper>
  );
  if (isInSection && !note && !search) return panel;

  return (
    <Stack spacing={1.5}>
      {note ? (
        <Typography color="text.secondary" variant="body2">
          {note}
        </Typography>
      ) : null}
      {panel}
      {search ?? null}
    </Stack>
  );
}
