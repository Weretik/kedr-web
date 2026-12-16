import { Box } from '@mui/material';

import { reportEase, riseIn } from './report-motion';

import type { SxProps, Theme } from '@mui/material/styles';
import type { ReactNode } from 'react';

interface AppearProps {
  children: ReactNode;
  /** Blocks of one page come one after another: 0, 1, 2… (60 ms apart). */
  order?: number;
  sx?: SxProps<Theme>;
}

/**
 * A block of «Звіти» fades in and rises 8 px (owner 2026-12-17: animations everywhere). Give it a
 * new `key` when its content changes to play it again. Reduced motion is honored by the theme.
 */
export function Appear({ children, order = 0, sx }: AppearProps) {
  return (
    <Box
      sx={[
        {
          animation: `${riseIn} 300ms ${reportEase} both`,
          animationDelay: `${order * 60}ms`,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
