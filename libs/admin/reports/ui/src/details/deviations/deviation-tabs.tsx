import {
  deviationKindLabels,
  formatDeviationDifference,
  formatDeviationValue,
} from '@admin/reports/model';
import { Box, Tab, Tabs, Typography } from '@mui/material';

import type { DeviationKind, DeviationMeasure, DeviationTabTotal } from '@admin/reports/model';

interface DeviationTabsProps {
  totals: readonly DeviationTabTotal[];
  value: DeviationKind;
  measure: DeviationMeasure;
  onChange: (kind: DeviationKind) => void;
}

/**
 * The switch at the top (owner 2026-12-16: one list at a time, no scrolling through three tables):
 * each tab carries its count and how much money it moved (concept A).
 */
export function DeviationTabs({ measure, onChange, totals, value }: DeviationTabsProps) {
  return (
    <Tabs
      aria-label="Що показати"
      onChange={(_event, kind: DeviationKind) => onChange(kind)}
      sx={{ borderBottom: 1, borderColor: 'divider' }}
      value={value}
      variant="scrollable"
    >
      {totals.map((total) => (
        <Tab
          key={total.kind}
          label={
            <Box sx={{ textAlign: 'left' }}>
              <Typography sx={{ fontWeight: 700 }} variant="body1">
                {deviationKindLabels[total.kind]} · {total.count}
              </Typography>
              <Typography
                color={
                  total.kind === 'sagging'
                    ? 'error.main'
                    : total.kind === 'overNorm'
                      ? 'success.main'
                      : 'text.secondary'
                }
                sx={{ fontWeight: 700 }}
                variant="body2"
              >
                {total.kind === 'rare'
                  ? formatDeviationValue(total.amount, measure)
                  : formatDeviationDifference(total.amount, measure)}
              </Typography>
            </Box>
          }
          sx={{ alignItems: 'flex-start', textTransform: 'none' }}
          value={total.kind}
        />
      ))}
    </Tabs>
  );
}
