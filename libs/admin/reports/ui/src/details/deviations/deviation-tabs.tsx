import {
  deviationKindLabels,
  formatDeviationDifference,
  formatDeviationValue,
  formatPositions,
} from '@admin/reports/model';
import { Box } from '@mui/material';

import { DeviationTabCard } from './deviation-tab-card';

import type { DeviationKind, DeviationMeasure, DeviationTabTotal } from '@admin/reports/model';

interface DeviationTabsProps {
  totals: readonly DeviationTabTotal[];
  value: DeviationKind;
  measure: DeviationMeasure;
  onChange: (kind: DeviationKind) => void;
}

const tones = { sagging: 'error', overNorm: 'success', rare: 'neutral' } as const;

/**
 * The switch at the top (owner 2026-12-16: one list at a time): three equal cards, the chosen one
 * outlined in green, the money large and in its color, the count small (owner 2026-12-17).
 */
export function DeviationTabs({ measure, onChange, totals, value }: DeviationTabsProps) {
  return (
    <Box
      aria-label="Що показати"
      role="tablist"
      sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}
    >
      {totals.map((total, index) => (
        <DeviationTabCard
          amount={
            total.kind === 'rare'
              ? formatDeviationValue(total.amount, measure)
              : formatDeviationDifference(total.amount, measure)
          }
          count={formatPositions(total.count)}
          key={total.kind}
          onSelect={() => onChange(total.kind)}
          order={index}
          selected={total.kind === value}
          title={deviationKindLabels[total.kind]}
          tone={tones[total.kind]}
        />
      ))}
    </Box>
  );
}
