import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

import { useChartColors } from '../charts/chart-colors';
import { softBlink } from '../motion/report-motion';

const Zero = styled('circle')({ animation: `${softBlink} 1.6s ease-in-out infinite` });

interface StockLineProps {
  /** End stock per month, oldest first. */
  values: readonly (number | null)[];
  label: string;
  /** Hover text of the point with this index: «бер 2026: 0 шт, закінчився». */
  pointTitle?: (index: number) => string;
  width?: number;
  height?: number;
  /** Zero points blink (spec admin/reports/003 R-30). */
  blink?: boolean;
}

/**
 * The stock line of «Не докупили»: a month that ended at zero is a red point; every point shows
 * its month and stock on hover (owner 2026-12-17).
 */
export function StockLine({
  blink = false,
  height = 36,
  label,
  pointTitle,
  values,
  width = 150,
}: StockLineProps) {
  const colors = useChartColors();
  const max = Math.max(1, ...values.map((value) => value ?? 0));
  const points = values.map((value, index) => ({
    value,
    x: values.length > 1 ? (index * (width - 8)) / (values.length - 1) + 4 : width / 2,
    y: height - 4 - ((height - 8) * Math.max(0, value ?? 0)) / max,
  }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'}${point.x} ${point.y}`).join(' ');
  const Point = blink ? Zero : 'circle';
  return (
    <Box
      aria-label={label}
      component="svg"
      height={height}
      role="img"
      sx={{ display: 'block', overflow: 'visible' }}
      width={width}
    >
      <path d={path} fill="none" stroke={colors.line} strokeWidth={2} />
      {points.map((point, index) =>
        point.value !== null && point.value <= 0 ? (
          <Point cx={point.x} cy={point.y} fill={colors.bad} key={`zero-${index}`} r={3.5} />
        ) : null,
      )}
      {pointTitle
        ? points.map((point, index) => (
            <circle
              cx={point.x}
              cy={point.y}
              fill="transparent"
              key={`hit-${index}`}
              r={6}
              style={{ cursor: 'default' }}
            >
              <title>{pointTitle(index)}</title>
            </circle>
          ))
        : null}
    </Box>
  );
}
