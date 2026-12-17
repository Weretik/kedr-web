import { formatMonthTitle, formatSeasonIndex, monthOfAfter } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Box, Stack, Typography } from '@mui/material';

import type { StockForecast } from '@admin/reports/model';

/**
 * «Сезон закупки» beside the season chart: the buy month and the two after it against a usual
 * month in words («у 2,9 раза більше», not «+190 %»), and how the forecast is counted (R-31).
 */
export function ForecastSeasonCard({ report, title }: { report: StockForecast; title: string }) {
  const second = monthOfAfter(report.month);
  const months = [
    { month: report.month, index: report.seasonIndex },
    ...report.nextIndexes.map((index, offset) => ({
      month: offset === 0 ? second : monthOfAfter(second),
      index,
    })),
  ];
  return (
    <SectionCard title={title}>
      <Stack divider={<Box sx={{ borderBottom: 1, borderColor: 'divider' }} />} spacing={1.25}>
        {months.map(({ index, month }) => (
          <Stack
            direction="row"
            key={month}
            spacing={2}
            sx={{ alignItems: 'baseline', justifyContent: 'space-between' }}
          >
            <Typography sx={{ fontWeight: 600 }} variant="body2">
              {formatMonthTitle(month)}
            </Typography>
            <Typography
              color={index >= 1.1 ? 'success.main' : 'text.primary'}
              sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}
              variant="body1"
            >
              {formatSeasonIndex(index)}
            </Typography>
          </Stack>
        ))}
      </Stack>
      <Typography color="text.secondary" sx={{ mt: 2 }} variant="body2">
        Проти звичайного місяця, по двох роках продажів. Прогноз = продаємо за місяць × сезонність.
        Взяти = прогноз − що є на складі зараз.
      </Typography>
    </SectionCard>
  );
}
