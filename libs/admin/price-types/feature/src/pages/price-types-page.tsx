import { useGetPriceTypesQuery } from '@admin/price-types/data-access';
import { PriceTypePanel, PriceTypesDataGrid } from '@admin/price-types/ui';
import { AdminPageHeader, NoticeSnackbar } from '@admin/shared/ui';
import { Card, Stack, Typography } from '@mui/material';

import { usePriceTypePanel } from '../hooks/use-price-type-panel';

/** «Типи цін»: 1C price types with the currency staff set for each; edited in the right panel. */
export function PriceTypesPage({ canEdit }: { canEdit: boolean }) {
  const list = useGetPriceTypesQuery();
  const panel = usePriceTypePanel();
  const current = panel.panel;
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Типи цін" />
      <Typography color="text.secondary" variant="body2">
        1С передає ціни без валюти. Валюта типу ціни визначає, у чому рахуються ціни клієнтів і
        замовлення: товари в гривнях і в доларах оформлюються окремими замовленнями.
      </Typography>
      <Card sx={{ overflow: 'hidden' }} variant="outlined">
        <PriceTypesDataGrid
          error={list.isError}
          loading={list.isLoading}
          onEdit={canEdit ? panel.edit : undefined}
          onRetry={() => void list.refetch()}
          onView={panel.view}
          rows={list.data ?? []}
        />
      </Card>
      {current && (
        <PriceTypePanel
          canEdit={canEdit}
          error={panel.error}
          key={`${current.priceType.id}-${current.mode}`}
          mode={current.mode}
          onClose={panel.close}
          onEdit={() => panel.edit(current.priceType)}
          onSave={(currency) => void panel.save(currency)}
          priceType={current.priceType}
          saving={panel.saving}
        />
      )}
      <NoticeSnackbar message={panel.notice} onClose={panel.clearNotice} />
    </Stack>
  );
}

export default PriceTypesPage;
