import { abcClasses, abcClassShares, stabilities, stabilityTexts } from '@admin/reports/model';
import { Box, Typography } from '@mui/material';

import { MatrixCellCard } from './matrix-cell-card';

import type { AbcClass, MatrixCellSummary, Stability } from '@admin/reports/model';

interface MatrixGridProps {
  cells: readonly MatrixCellSummary[];
  abcClass: AbcClass;
  stability: Stability;
  onSelect: (abcClass: AbcClass, stability: Stability) => void;
}

/** The 3×3 grid: A/B/C rows, «Рівно/Скаче/Рідко» columns; a cell chooses the list (R-35). */
export function MatrixGrid({ abcClass, cells, onSelect, stability }: MatrixGridProps) {
  const cellOf = (value: AbcClass, column: Stability): MatrixCellSummary =>
    cells.find((item) => item.class === value && item.stability === column) ?? {
      class: value,
      stability: column,
      count: 0,
      share: 0,
    };
  return (
    <Box
      sx={{
        alignItems: 'stretch',
        display: 'grid',
        gap: 1.5,
        gridTemplateColumns: {
          xs: '64px repeat(3, minmax(0, 1fr))',
          md: '120px repeat(3, minmax(0, 1fr))',
        },
        overflowX: 'auto',
      }}
    >
      <Box />
      {stabilities.map((column) => (
        <Box key={column}>
          <Typography sx={{ fontWeight: 700 }}>{stabilityTexts[column].title}</Typography>
          <Typography color="text.secondary" variant="caption">
            {stabilityTexts[column].text}
          </Typography>
        </Box>
      ))}
      {abcClasses.map((value, row) => [
        <Box
          key={value}
          sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
        >
          <Typography sx={{ fontWeight: 800 }} variant="h5">
            {value}
          </Typography>
          <Typography color="text.secondary" variant="caption">
            {abcClassShares[value]}
          </Typography>
        </Box>,
        ...stabilities.map((column, index) => (
          <MatrixCellCard
            cell={cellOf(value, column)}
            index={row * 3 + index}
            key={`${value}-${column}`}
            onSelect={() => onSelect(value, column)}
            selected={value === abcClass && column === stability}
          />
        )),
      ])}
    </Box>
  );
}
