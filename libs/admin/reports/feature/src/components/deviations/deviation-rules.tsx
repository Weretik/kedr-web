import { describeUsual, formatReportPeriod } from '@admin/reports/model';
import { Alert, Stack, Typography } from '@mui/material';

import type { SalesDeviations } from '@admin/reports/model';

/** «Як рахуємо» in plain words, and a note when the month is still running. */
export function DeviationRules({ report }: { report: SalesDeviations }) {
  if (report.comparedMonths.length === 0)
    return (
      <Alert severity="info">
        Немає інших місяців для порівняння. Завантажте ще хоча б один місяць.
      </Alert>
    );

  return (
    <Stack spacing={1.5}>
      {report.isWholeMonth ? null : (
        <Alert severity="info">
          Місяць ще не повний ({formatReportPeriod(report.periodFrom, report.periodTo)}): «зазвичай»
          перераховано на ту саму кількість днів.
        </Alert>
      )}
      <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5 }}>
        {describeUsual(report.comparedMonths, report.threshold, report.base).map((line) => (
          <Typography color="text.secondary" component="li" key={line} variant="body2">
            {line}
          </Typography>
        ))}
      </Stack>
    </Stack>
  );
}
