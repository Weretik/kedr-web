import { deviationTabTotals } from '@admin/reports/model';
import { DeviationTabs } from '@admin/reports/ui';
import { AdminPageHeader } from '@admin/shared/ui';
import { Alert, Box, Button, Stack } from '@mui/material';
import { useState } from 'react';

import { DeviationChartPanel } from '../../components/deviations/deviation-chart-panel';
import { DeviationColumn } from '../../components/deviations/deviation-column';
import { DeviationFilters } from '../../components/deviations/deviation-filters';
import { DeviationRules } from '../../components/deviations/deviation-rules';
import { useSalesDeviations } from '../../hooks/sales/use-sales-deviations';

import type { ChartTarget } from '../../components/deviations/deviation-chart-panel';

/** «Провисання»: tabs with money on top, products and buyers side by side, «Графік» on the right. */
export function SalesDeviationsPage() {
  const view = useSalesDeviations();
  const [target, setTarget] = useState<ChartTarget | null>(null);
  const products = view.products.data;
  const noMonths = !view.monthsLoading && !view.monthsError && view.months.length === 0;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Провисання та понаднорма" />
      {noMonths ? (
        <Alert severity="info">
          Ще немає жодного місяця. Завантажте звіт 1С у «Завантаження продажів».
        </Alert>
      ) : (
        <DeviationFilters
          base={view.base}
          measure={view.measure}
          month={view.month}
          months={view.months}
          onBaseChange={view.setBase}
          onMeasureChange={view.setMeasure}
          onMonthChange={view.setMonth}
          onThresholdChange={view.setThreshold}
          threshold={view.threshold}
          thresholdIssue={view.thresholdIssue}
        />
      )}
      {view.monthsError ? (
        <Alert action={<Button onClick={view.refetchMonths}>Повторити</Button>} severity="error">
          Не вдалося завантажити список місяців.
        </Alert>
      ) : null}
      {products && !view.products.isError ? (
        <DeviationTabs
          measure={view.measure}
          onChange={view.setTab}
          totals={deviationTabTotals(products)}
          value={view.tab}
        />
      ) : null}
      {view.month && !view.thresholdIssue ? (
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            opacity: view.products.isFetching || view.buyers.isFetching ? 0.6 : 1,
          }}
        >
          {(['products', 'buyers'] as const).map((subject) => (
            <DeviationColumn
              key={subject}
              measure={view.measure}
              onShowChart={(row, rowSubject) => setTarget({ row, subject: rowSubject })}
              report={view[subject]}
              subject={subject}
              tab={view.tab}
            />
          ))}
        </Box>
      ) : null}
      {products && !view.products.isError ? <DeviationRules report={products} /> : null}
      <DeviationChartPanel
        base={view.base}
        measure={view.measure}
        month={view.month}
        onClose={() => setTarget(null)}
        target={target}
      />
    </Stack>
  );
}
