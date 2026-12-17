import { uploadDataKinds } from '@admin/reports/model';
import { AdminPageHeader } from '@admin/shared/ui';
import { Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { SalesUploadsView } from '../../components/sales-data/sales-uploads-view';
import { StockUploadsView } from '../../components/stock/stock-uploads-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';

import type { UploadDataKind } from '@admin/reports/model';

/** «Завантаження даних» (spec admin/reports/003 R-36): «Продажі | Рух товарів» as `data`. */
export function DataUploadsPage() {
  const [data, setData] = useAddressValue<UploadDataKind>('data', uploadDataKinds, 'sales');
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <ToggleButtonGroup
            aria-label="Які дані"
            exclusive
            onChange={(_event, value: UploadDataKind | null) => value && setData(value)}
            size="small"
            value={data}
          >
            <ToggleButton value="sales">Продажі</ToggleButton>
            <ToggleButton value="movement">Рух товарів</ToggleButton>
          </ToggleButtonGroup>
        }
        title="Завантаження даних"
      />
      {data === 'sales' ? <SalesUploadsView /> : <StockUploadsView />}
    </Stack>
  );
}
