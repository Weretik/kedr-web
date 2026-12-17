import { buyerFlowChartData } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';

import { paleColor, softColor, useChartColors } from '../../../components/charts/chart-colors';

import type { BuyerFlowMonth } from '@admin/reports/model';

interface BuyerFlowChartProps {
  months: readonly BuyerFlowMonth[];
  runningUntil: string | null;
}

const label = (item: { value: number | null }) => (item.value ? String(item.value) : null);

/**
 * «Прийшли і пішли по місяцях»: new up, lost down, in soft green and red with bold white numbers
 * inside; under each month the difference (owner 2026-12-17); a running month pale. The bars grow
 * once on the first draw (x-charts animation).
 */
export function BuyerFlowChart({ months, runningUntil }: BuyerFlowChartProps) {
  const colors = useChartColors();
  const good = softColor(colors.main);
  const bad = softColor(colors.bad);
  const data = buyerFlowChartData(months, runningUntil);
  const last = data.labels.length - 1;
  // The running month goes to its own pale series, so only its column is lighter.
  const split = (values: number[], running: boolean) =>
    values.map((value, index) =>
      (index === last && data.running !== null) === running ? value : null,
    );
  const series = (id: string, values: number[], color: string, name: string, running: boolean) => ({
    barLabel: label,
    color: running ? paleColor(color) : color,
    data: split(values, running),
    id,
    label: name,
    stack: 'flow',
    stackOffset: 'diverging' as const,
    valueFormatter: (value: number | null) => (value === null ? null : String(Math.abs(value))),
  });

  return (
    <BarChart
      aria-label="Нові й втрачені покупці по місяцях"
      height={280}
      series={[
        series('new', data.newValues, good, 'нові', false),
        series('lost', data.lostValues, bad, 'втрачені', false),
        ...(data.running === null
          ? []
          : [
              series('new-running', data.newValues, good, `${data.running} ще не повний`, true),
              {
                ...series('lost-running', data.lostValues, bad, '', true),
                label: undefined,
              },
            ]),
      ]}
      slotProps={{ legend: { position: { vertical: 'top', horizontal: 'center' } } }}
      sx={{
        '& .MuiBarLabel-root': { fill: '#fff', fontSize: 15, fontWeight: 800 },
      }}
      xAxis={[
        {
          data: data.labels,
          height: 48,
          scaleType: 'band',
          tickLabelStyle: { fontWeight: 700 },
          valueFormatter: (month: string) => `${month}\n${data.differences[month] ?? ''}`,
        },
      ]}
      yAxis={[{ tickMinStep: 1, width: 40 }]}
    />
  );
}
