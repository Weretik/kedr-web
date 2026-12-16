import { styled } from '@mui/material/styles';
import { useXScale, useYScale } from '@mui/x-charts/hooks';

import { pulseRing, reportEase } from './report-motion';

const Ring = styled('circle')({
  animation: `${pulseRing} 2s ${reportEase} infinite`,
  transformBox: 'fill-box',
  transformOrigin: 'center',
});

interface LivePointProps {
  /** The x-axis label of the running month. */
  label: string;
  value: number;
  color: string;
}

/**
 * A pulsing point on the running month of a line chart (owner 2026-12-17): a dot with a ring that
 * grows and fades every 2 s, like «в ефірі». Drawn inside the chart, so it follows its scales.
 */
export function LivePoint({ color, label, value }: LivePointProps) {
  const xScale = useXScale<'point'>();
  const yScale = useYScale();
  const x = xScale(label);
  const y = yScale(value);
  if (x === undefined || y === undefined) return null;

  return (
    <g aria-hidden pointerEvents="none">
      <Ring cx={x} cy={y} fill={color} r={5} />
      <circle cx={x} cy={y} fill={color} r={5} />
    </g>
  );
}
