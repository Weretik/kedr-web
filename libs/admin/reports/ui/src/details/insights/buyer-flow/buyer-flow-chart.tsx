import { buyerFlowChartData } from '@admin/reports/model';
import { BarChart } from '@mui/x-charts/BarChart';

import { useChartColors } from '../../../components/charts/chart-colors';

import type { BuyerFlowMonth } from '@admin/reports/model';

interface BuyerFlowChartProps {
  months: readonly BuyerFlowMonth[];
  runningUntil: string | null;
}

const pale = (color: string) => `color-mix(in srgb, ${color} 40%, transparent)`;
const label = (item: { value: number | null }) => (item.value ? String(item.value) : null);

/** «Прийшли і пішли по місяцях»: new up in green, lost down in red, a running month pale. */
export function BuyerFlowChart({ months, runningUntil }: BuyerFlowChartProps) {
  const colors = useChartColors();
  const data = buyerFlowChartData(months, runningUntil);
  const last = data.labels.length - 1;
  // The running month goes to its own pale series, so only its column is lighter.
  const split = (values: number[], running: boolean) =>
    values.map((value, index) =>
      (index === last && data.running !== null) === running ? value : null,
    );
  const series = (id: string, values: number[], color: string, name: string, running: boolean) => ({
    barLabel: label,
    color: running ? pale(color) : color,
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
        series('new', data.newValues, colors.main, 'нові', false),
        series('lost', data.lostValues, colors.bad, 'втрачені', false),
        ...(data.running === null
          ? []
          : [
              series(
                'new-running',
                data.newValues,
                colors.main,
                `${data.running} ще не повний`,
                true,
              ),
              {
                ...series('lost-running', data.lostValues, colors.bad, '', true),
                label: undefined,
              },
            ]),
      ]}
      slotProps={{ legend: { position: { vertical: 'top', horizontal: 'center' } } }}
      xAxis={[{ data: data.labels, height: 32, scaleType: 'band' }]}
      yAxis={[{ tickMinStep: 1, width: 40 }]}
    />
  );
}
