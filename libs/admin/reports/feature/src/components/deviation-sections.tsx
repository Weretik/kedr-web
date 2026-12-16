import { describeUsual, formatReportPeriod } from '@admin/reports/model';
import { DeviationTable } from '@admin/reports/ui';
import { SectionCard } from '@admin/shared/ui';
import { Alert, Stack, Typography } from '@mui/material';
import { useState } from 'react';

import { DeviationChartPanel } from './deviation-chart-panel';

import type { DeviationRow, SalesDeviations } from '@admin/reports/model';

/** Sagging, over-norm and rare products of one month, with what «зазвичай» means. */
export function DeviationSections({ report }: { report: SalesDeviations }) {
  const compared = report.comparedMonths;
  const [chartRow, setChartRow] = useState<DeviationRow | null>(null);

  return (
    <Stack spacing={3}>
      {compared.length === 0 ? (
        <Alert severity="info">
          Немає інших місяців для порівняння. Завантажте ще хоча б один місяць.
        </Alert>
      ) : (
        <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5 }}>
          {describeUsual(compared, report.threshold).map((line) => (
            <Typography color="text.secondary" component="li" key={line} variant="body2">
              {line}
            </Typography>
          ))}
        </Stack>
      )}
      {report.isWholeMonth ? null : (
        <Alert severity="info">
          Місяць ще не повний ({formatReportPeriod(report.periodFrom, report.periodTo)}): «зазвичай»
          перераховано на ту саму кількість днів.
        </Alert>
      )}
      <SectionCard title={`Провисання: ${report.sagging.length}`}>
        <DeviationTable
          emptyText="Провисань немає."
          measure={report.measure}
          onShowChart={setChartRow}
          rows={report.sagging}
        />
      </SectionCard>
      <SectionCard title={`Понаднормові продажі: ${report.overNorm.length}`}>
        <DeviationTable
          emptyText="Понаднормових продажів немає."
          measure={report.measure}
          onShowChart={setChartRow}
          rows={report.overNorm}
        />
      </SectionCard>
      <SectionCard title={`Рідкісні товари: ${report.rareTotal}`}>
        <Typography color="text.secondary" sx={{ mb: 2 }} variant="body2">
          Продавались менше ніж у половині з {compared.length} місяців, тому їх не порівнюємо з
          порогом. Тут лише ті, що продались цього місяця.
          {report.rare.length < report.rareTotal ? ` Показано перші ${report.rare.length}.` : ''}
        </Typography>
        <DeviationTable
          emptyText="Рідкісних товарів немає."
          measure={report.measure}
          onShowChart={setChartRow}
          rows={report.rare}
        />
      </SectionCard>
      <DeviationChartPanel onClose={() => setChartRow(null)} report={report} row={chartRow} />
    </Stack>
  );
}
