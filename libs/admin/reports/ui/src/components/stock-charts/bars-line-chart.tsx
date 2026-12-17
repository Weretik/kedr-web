import { barNumber, formatAxisNumber } from '@admin/reports/model';
import { BarPlot } from '@mui/x-charts/BarChart';
import { ChartsAxisHighlight } from '@mui/x-charts/ChartsAxisHighlight';
import { ChartsContainer } from '@mui/x-charts/ChartsContainer';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { ChartsTooltip } from '@mui/x-charts/ChartsTooltip';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import { LinePlot, MarkPlot } from '@mui/x-charts/LineChart';

import { breathe, softBlink } from '../motion/report-motion';

export interface ChartBars {
  id: string;
  label: string;
  data: (number | null)[];
  color: string;
  /** Bars of one stack sit on each other («продається» + «без продажів»). */
  stack?: string;
}

export interface ChartMark {
  /** The x label the mark stands on. */
  at: string;
  text: string;
  color: string;
  blink?: boolean;
}

interface BarsLineChartProps {
  label: string;
  labels: string[];
  bars: ChartBars[];
  /** A line on its own right scale: the end stock, the season %. */
  line?: { label: string; data: (number | null)[]; color: string; format: (v: number) => string };
  /** A horizontal line on the bar scale: «зазвичай». */
  reference?: { value: number; text: string; color: string };
  marks?: ChartMark[];
  format?: (value: number) => string;
  height?: number;
  /** Ids of bar series that breathe (the running month) or blink (a problem). */
  breathing?: string[];
  blinking?: string[];
  /** Large white numbers inside the bars that are big enough (owner 2026-12-17). */
  numbers?: (value: number) => string;
}

const barNumberStyle = { fill: '#fff', fontSize: 14, fontWeight: 800 };

/**
 * Month bars with an optional line on a right scale, a reference line and labelled marks (spec
 * admin/reports/003): x-charts 9 composition; series carry `data-series=<id>`, keyframes go through sx.
 */
export function BarsLineChart(props: BarsLineChartProps) {
  const { bars, blinking = [], breathing = [], format = formatAxisNumber, line, numbers } = props;
  const series = [
    ...bars.map((item) => ({
      ...item,
      type: 'bar' as const,
      ...(numbers
        ? {
            barLabel: (
              item: { value: number | null },
              context: { bar: { width: number; height: number } },
            ) => barNumber(item.value, context.bar, numbers),
          }
        : {}),
      valueFormatter: (v: number | null) => (v === null ? null : format(v)),
    })),
    ...(line
      ? [
          {
            id: 'line',
            type: 'line' as const,
            yAxisId: 'right',
            label: line.label,
            data: line.data,
            color: line.color,
            valueFormatter: (v: number | null) => (v === null ? null : line.format(v)),
          },
        ]
      : []),
  ];
  const animated = [
    ...breathing.map((id) => [id, `${breathe} 2.4s ease-in-out infinite`] as const),
    ...blinking.map((id) => [id, `${softBlink} 1.6s ease-in-out infinite`] as const),
  ];

  return (
    <ChartsContainer
      aria-label={props.label}
      height={props.height ?? 280}
      series={series}
      sx={{
        ...Object.fromEntries(
          animated.map(([id, animation]) => [`& [data-series="${id}"]`, { animation }]),
        ),
        '& .MuiBarLabel-root': barNumberStyle,
      }}
      xAxis={[{ id: 'x', data: props.labels, scaleType: 'band', height: 32 }]}
      yAxis={[
        { id: 'left', min: 0, valueFormatter: format, width: 64 },
        ...(line
          ? [
              {
                id: 'right',
                min: 0,
                position: 'right' as const,
                valueFormatter: line.format,
                width: 64,
              },
            ]
          : []),
      ]}
    >
      <BarPlot borderRadius={4} />
      {line ? <LinePlot /> : null}
      {line ? <MarkPlot /> : null}
      <ChartsXAxis axisId="x" />
      <ChartsYAxis axisId="left" />
      {line ? <ChartsYAxis axisId="right" /> : null}
      {props.reference ? (
        <ChartsReferenceLine
          label={props.reference.text}
          labelAlign="end"
          lineStyle={{ stroke: props.reference.color, strokeDasharray: '6 4', strokeWidth: 2 }}
          y={props.reference.value}
        />
      ) : null}
      {(props.marks ?? []).map((mark) => (
        <ChartsReferenceLine
          key={mark.at}
          label={mark.text}
          labelStyle={{ fill: mark.color, fontWeight: 800 }}
          lineStyle={{ stroke: mark.color, strokeDasharray: '4 4' }}
          x={mark.at}
        />
      ))}
      <ChartsAxisHighlight x="band" />
      <ChartsTooltip />
    </ChartsContainer>
  );
}
