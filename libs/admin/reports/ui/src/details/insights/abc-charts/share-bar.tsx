import { Box } from '@mui/material';

interface ShareBarProps {
  /** 0–100. */
  percent: number;
  width?: number;
}

/** A thin green bar on a grey track: a share of the turnover, «N з M» buyers. */
export function ShareBar({ percent, width = 120 }: ShareBarProps) {
  const filled = Math.max(0, Math.min(100, percent));
  return (
    <Box
      aria-hidden
      sx={{ bgcolor: 'action.hover', borderRadius: 99, flexShrink: 0, height: 8, width }}
    >
      <Box
        sx={{
          bgcolor: 'primary.main',
          borderRadius: 99,
          height: '100%',
          transition: 'width 300ms',
          width: `${filled}%`,
        }}
      />
    </Box>
  );
}
