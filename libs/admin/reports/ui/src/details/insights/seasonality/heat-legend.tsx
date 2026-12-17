import { Box } from '@mui/material';

import { heatFill } from './heat-cell';
import { useChartColors } from '../../../components/charts/chart-colors';

import type { HeatLevel } from '@admin/reports/model';

/** The legend under the table title. */
export function HeatLegend() {
  const colors = useChartColors();
  const items: { level: HeatLevel; text: string }[] = [
    { level: 'strong', text: 'сильний місяць (вище середнього на 25 %+)' },
    { level: 'above', text: 'вище середнього' },
    { level: 'weak', text: 'слабкий' },
  ];
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      {items.map((item) => (
        <Box
          key={item.level}
          sx={{ alignItems: 'center', display: 'flex', gap: 0.75, fontSize: 13 }}
        >
          <Box
            sx={{ bgcolor: heatFill(item.level, colors), borderRadius: 0.5, height: 12, width: 12 }}
          />
          {item.text}
        </Box>
      ))}
    </Box>
  );
}
