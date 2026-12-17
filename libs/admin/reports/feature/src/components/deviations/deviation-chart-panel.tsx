import { useGetSalesDeviationItemQuery } from '@admin/reports/data-access';
import { DeviationItemView } from '@admin/reports/ui';
import { AdminEditPanel } from '@admin/shared/ui';
import { Alert, Button, Link, Skeleton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { reportErrorMessage } from '../../errors/report-error-message';
import { reportsPaths } from '../../reports.paths';

import type {
  ComparisonBase,
  DeviationMeasure,
  DeviationRow,
  DeviationSubject,
} from '@admin/reports/model';

export interface ChartTarget {
  /** Any report row: the panel needs only its key, name and code. */
  row: Pick<DeviationRow, 'key' | 'name' | 'code'>;
  subject: DeviationSubject;
}

interface DeviationChartPanelProps {
  target: ChartTarget | null;
  month: string;
  measure: DeviationMeasure;
  base: ComparisonBase;
  onClose: () => void;
}

/** The right panel «Графік» of a product or a buyer (concept C, backend R-16). */
export function DeviationChartPanel({
  base,
  measure,
  month,
  onClose,
  target,
}: DeviationChartPanelProps) {
  const item = useGetSalesDeviationItemQuery(
    { month, key: target?.row.key ?? '', subject: target?.subject ?? 'products', measure, base },
    { skip: !target },
  );
  const row = target?.row;
  const code = row?.code;

  return (
    <AdminEditPanel
      onClose={onClose}
      open={target !== null}
      subtitle={code ? `Код ${code}` : undefined}
      title={row?.name ?? ''}
    >
      {item.isError ? (
        <Alert action={<Button onClick={() => item.refetch()}>Повторити</Button>} severity="error">
          {reportErrorMessage(item.error, 'Немає продажів за цей місяць.')}
        </Alert>
      ) : !item.data || item.data.key !== row?.key ? (
        <Skeleton height={420} variant="rounded" />
      ) : (
        <DeviationItemView
          actions={
            target?.subject === 'products' ? (
              <>
                {code ? (
                  <Link
                    component={RouterLink}
                    to={`/catalog?searchTerm=${encodeURIComponent(code)}`}
                  >
                    Картка товару в каталозі
                  </Link>
                ) : null}
                <Link
                  component={RouterLink}
                  to={`${reportsPaths.salesByMonth}?product=${encodeURIComponent(row.name)}`}
                >
                  Усі продажі товару
                </Link>
              </>
            ) : null
          }
          item={item.data}
        />
      )}
    </AdminEditPanel>
  );
}
