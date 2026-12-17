import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

import { growUp, reportEase } from '../motion/report-motion';

const Bar = styled('rect')({
  animation: `${growUp} 400ms ${reportEase} both`,
  transformBox: 'fill-box',
  transformOrigin: 'bottom',
});

interface MiniBarsProps {
  values: readonly (number | null)[];
  /** Read out instead of the drawing. */
  label: string;
  /** The color of each bar; empty months are a low grey stub. */
  colorOf: (value: number, index: number) => string;
  emptyColor: string;
  width?: number;
  height?: number;
  /** A dashed line before this bar: 2025 | 2026. */
  separatorAt?: number;
}

/** Small month bars in a table cell: sales by month, outgoing, the cover trend (concept 02, 05, 07). */
export function MiniBars({
  colorOf,
  emptyColor,
  height = 32,
  label,
  separatorAt,
  values,
  width = 160,
}: MiniBarsProps) {
  const max = Math.max(1, ...values.map((value) => value ?? 0));
  const step = width / Math.max(1, values.length);
  return (
    <Box
      aria-label={label}
      component="svg"
      height={height}
      role="img"
      sx={{ display: 'block' }}
      width={width}
    >
      {values.map((value, index) => {
        const size = value ? Math.max(2, ((height - 2) * value) / max) : 2;
        return (
          <Bar
            fill={value ? colorOf(value, index) : emptyColor}
            height={size}
            key={index}
            rx={1.5}
            style={{ animationDelay: `${index * 20}ms` }}
            width={Math.max(1, step - 1.5)}
            x={index * step}
            y={height - size}
          />
        );
      })}
      {separatorAt ? (
        <line
          stroke={emptyColor}
          strokeDasharray="2 2"
          x1={separatorAt * step - 0.75}
          x2={separatorAt * step - 0.75}
          y1={0}
          y2={height}
        />
      ) : null}
    </Box>
  );
}
