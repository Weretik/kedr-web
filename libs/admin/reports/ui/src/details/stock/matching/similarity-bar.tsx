import { nameDifference } from '@admin/reports/model';
import { Stack, Typography } from '@mui/material';

import { useChartColors } from '../../../components/charts/chart-colors';
import { FillBar } from '../../../components/stock-charts/fill-bar';

import type { CodeSuggestion } from '@admin/reports/model';

/** The similarity as a short bar and a percent, colored by the verdict. */
export function SimilarityBar({ name, suggestion }: { name: string; suggestion: CodeSuggestion }) {
  const colors = useChartColors();
  const { verdict } = nameDifference(name, suggestion.name);
  const percent = Math.round(suggestion.similarity * 100);
  const color = verdict === 'same' ? colors.main : verdict === 'extra' ? colors.warn : colors.bad;
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <FillBar color={color} percent={percent} track={colors.track} width={70} />
      <Typography sx={{ fontWeight: 700 }} variant="caption">
        {percent} %
      </Typography>
    </Stack>
  );
}
