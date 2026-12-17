import { Box } from '@mui/material';

import { growWidth, reportEase, softBlink } from '../motion/report-motion';

interface FillBarProps {
  /** 0–100. */
  percent: number;
  color: string;
  track: string;
  /** A thin mark at this % of the bar: 3 or 6 months. */
  markAt?: number;
  width?: number | string;
  height?: number;
  blink?: boolean;
  delay?: number;
}

/** A bar that fills from the left once: months of cover, a share of turnover. */
export function FillBar({
  blink = false,
  color,
  delay = 0,
  height = 8,
  markAt,
  percent,
  track,
  width = 120,
}: FillBarProps) {
  return (
    <Box
      aria-hidden
      sx={{ bgcolor: track, borderRadius: 99, flexShrink: 0, height, position: 'relative', width }}
    >
      <Box
        sx={{
          animation: [
            `${growWidth} 500ms ${reportEase} both`,
            blink ? `${softBlink} 1.6s ease-in-out 600ms infinite` : '',
          ]
            .filter(Boolean)
            .join(', '),
          animationDelay: `${delay}ms`,
          bgcolor: color,
          borderRadius: 99,
          height: '100%',
          transformOrigin: 'left',
          width: `${Math.max(0, Math.min(100, percent))}%`,
        }}
      />
      {markAt === undefined ? null : (
        <Box
          sx={{
            bgcolor: 'text.primary',
            bottom: -3,
            left: `${markAt}%`,
            opacity: 0.35,
            position: 'absolute',
            top: -3,
            width: 2,
          }}
        />
      )}
    </Box>
  );
}
