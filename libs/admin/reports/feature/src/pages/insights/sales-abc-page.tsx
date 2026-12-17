import { abcViews } from '@admin/reports/model';
import { AdminPageHeader } from '@admin/shared/ui';
import { Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { AbcSalesView } from '../../components/abc/abc-sales-view';
import { StockMatrixView } from '../../components/abc/stock-matrix-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';

import type { AbcView } from '@admin/reports/model';

/**
 * «ABC і великі покупці» (spec 002 R-21): the ABC of the period, or «Товари: важливість ×
 * стабільність» (spec 003 R-35) as `view=matrix`.
 */
export function SalesAbcPage() {
  const [view, setView] = useAddressValue<AbcView>('view', abcViews, 'abc');
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
          <ToggleButtonGroup
            aria-label="Вид"
            exclusive
            onChange={(_event, value: AbcView | null) => value && setView(value)}
            size="small"
            value={view}
          >
            <ToggleButton value="abc">ABC</ToggleButton>
            <ToggleButton value="matrix">Товари: важливість × стабільність</ToggleButton>
          </ToggleButtonGroup>
        }
        title="ABC і великі покупці"
      />
      {view === 'matrix' ? <StockMatrixView /> : <AbcSalesView />}
    </Stack>
  );
}
