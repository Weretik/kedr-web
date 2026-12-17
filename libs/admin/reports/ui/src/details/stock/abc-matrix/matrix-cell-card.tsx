import { matrixAdvice, stabilityTexts } from '@admin/reports/model';
import { Box, Card, CardActionArea, Stack, Typography } from '@mui/material';

import { ToneChip } from '../../../components/cards/tone-chip';
import { useChartColors } from '../../../components/charts/chart-colors';
import { FillBar } from '../../../components/stock-charts/fill-bar';

import type { MatrixCellSummary } from '@admin/reports/model';

interface MatrixCellCardProps {
  cell: MatrixCellSummary;
  selected: boolean;
  onSelect: () => void;
  /** The order the cells appear in, for the staggered rise (R-27). */
  index: number;
}

/** One cell of «важливість × стабільність»: count, share of turnover and what to do (R-35). */
export function MatrixCellCard({ cell, index, onSelect, selected }: MatrixCellCardProps) {
  const colors = useChartColors();
  const advice = matrixAdvice(cell.class, cell.stability);
  const share =
    cell.share < 1 ? cell.share.toFixed(1).replace('.', ',') : String(Math.round(cell.share));
  return (
    <Card
      sx={(theme) => ({
        borderColor: selected ? 'primary.main' : 'divider',
        boxShadow: selected
          ? `inset 0 0 0 1px ${(theme.vars ?? theme).palette.primary.main}`
          : 'none',
        height: '100%',
      })}
      variant="outlined"
    >
      <CardActionArea
        aria-label={`${cell.class} · ${stabilityTexts[cell.stability].short}: ${cell.count}`}
        aria-pressed={selected}
        onClick={onSelect}
        sx={{ height: '100%', px: 2, py: 1.5 }}
      >
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography sx={{ fontWeight: 800 }} variant="h5">
            {cell.count}
          </Typography>
          <ToneChip label={advice.label} tone={advice.tone} />
        </Stack>
        <Typography color="text.secondary" variant="body2">
          товарів · {share} % обороту
        </Typography>
        <Box sx={{ mt: 1 }}>
          <FillBar
            color={colors.main}
            delay={index * 50}
            height={7}
            percent={Math.max(1, cell.share)}
            width="100%"
            track={colors.track}
          />
        </Box>
      </CardActionArea>
    </Card>
  );
}
