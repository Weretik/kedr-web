import { Box } from '@mui/material';

import type { ReactNode } from 'react';

interface ChoiceCardGridProps {
  children: ReactNode;
  /** Cards in a row on wide screens: four, or three for the ABC classes. */
  columns?: 3 | 4;
  label?: string;
}

/** The cards in a row on wide screens, two (or one for three cards) on phones. */
export function ChoiceCardGrid({ children, columns = 4, label }: ChoiceCardGridProps) {
  return (
    <Box
      aria-label={label}
      role={label ? 'group' : undefined}
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: {
          xs: columns === 4 ? '1fr 1fr' : '1fr',
          md: columns === 4 ? '1fr 1fr' : 'repeat(3, 1fr)',
          lg: `repeat(${columns}, 1fr)`,
        },
      }}
    >
      {children}
    </Box>
  );
}
