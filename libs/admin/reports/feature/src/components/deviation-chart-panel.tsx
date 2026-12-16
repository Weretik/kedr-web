import { useGetSalesByMonthQuery } from '@admin/reports/data-access';
import { deviationChartData } from '@admin/reports/model';
import { DeviationChart } from '@admin/reports/ui';
import { AdminEditPanel } from '@admin/shared/ui';
import { Alert, Button, Skeleton, Typography } from '@mui/material';

import type { DeviationRow, SalesDeviations } from '@admin/reports/model';

interface DeviationChartPanelProps {
  report: SalesDeviations;
  /** The product to draw; null closes the panel. */
  row: DeviationRow | null;
  onClose: () => void;
}

/** One product's months against «зазвичай», read from «Продажі по місяцях» by its name (R-11). */
export function DeviationChartPanel({ onClose, report, row }: DeviationChartPanelProps) {
  const sales = useGetSalesByMonthQuery(
    { product: row?.productName ?? '', buyerKey: '', page: 1, pageSize: 50 },
    { skip: !row },
  );
  const product = sales.data?.products.find((item) => item.productKey === row?.productKey);

  return (
    <AdminEditPanel
      onClose={onClose}
      open={row !== null}
      subtitle={row?.productName}
      title="Продажі по місяцях"
    >
      <Typography color="text.secondary" variant="body2">
        Темний стовпчик — цей місяць, пунктир — «зазвичай»
        {report.isWholeMonth ? '.' : ' на ту саму кількість днів, бо місяць ще не повний.'}
      </Typography>
      {sales.isError ? (
        <Alert action={<Button onClick={() => sales.refetch()}>Повторити</Button>} severity="error">
          Не вдалося завантажити продажі товару.
        </Alert>
      ) : !sales.data ? (
        <Skeleton height={260} variant="rounded" />
      ) : row ? (
        <DeviationChart
          currency={row.currency}
          data={deviationChartData({
            row,
            sales: product?.months ?? [],
            comparedMonths: report.comparedMonths,
            month: report.month,
            measure: report.measure,
          })}
          measure={report.measure}
        />
      ) : null}
    </AdminEditPanel>
  );
}
