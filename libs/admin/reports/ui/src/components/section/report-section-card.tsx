import { Box, Card, Stack } from '@mui/material';
import { useState } from 'react';

import { ReportPanelSlotContext } from './report-panel-slot';

import type { ReactNode } from 'react';

interface ReportSectionCardProps {
  /** The tabs of the section, always in place while the reports under them change. */
  tabs: ReactNode;
  /** The open report; its `ReportToolbar` moves into the card right under the tabs. */
  children: ReactNode;
}

/** One card with the tabs and the settings of the open report, then the report itself (R-38). */
export function ReportSectionCard({ children, tabs }: ReportSectionCardProps) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  return (
    <ReportPanelSlotContext value={slot}>
      <Stack spacing={3}>
        <Card sx={{ overflow: 'hidden' }} variant="outlined">
          {tabs}
          <Box ref={setSlot} />
        </Card>
        {children}
      </Stack>
    </ReportPanelSlotContext>
  );
}
