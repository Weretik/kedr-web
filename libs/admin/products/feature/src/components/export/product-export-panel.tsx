import { ProductExportCategories, ProductExportScopeField } from '@admin/products/ui';
import { AdminEditPanel, SectionCard } from '@admin/shared/ui';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { Alert, Button, Typography } from '@mui/material';

import { productCountText } from '../../model/product-export-text';

import type { ProductExportController } from '../../hooks/export/use-product-export';

interface ProductExportPanelProps {
  panel: ProductExportController;
  categoriesLoading: boolean;
  categoriesError: boolean;
}

/** «Експорт товарів в Excel»: every product or the chosen categories (spec admin/products/003). */
export function ProductExportPanel({
  categoriesError,
  categoriesLoading,
  panel,
}: ProductExportPanelProps) {
  const { busy, selection } = panel;
  const countKnown = !categoriesError && !categoriesLoading;

  return (
    <AdminEditPanel
      actions={
        <>
          {countKnown ? (
            <Typography
              aria-live="polite"
              sx={{ alignSelf: 'center', mr: 'auto !important' }}
              variant="body2"
            >
              У файлі буде {productCountText(selection.productCount)}
            </Typography>
          ) : null}
          <Button disabled={busy} onClick={panel.close}>
            Скасувати
          </Button>
          <Button
            disabled={!panel.ready}
            loading={busy}
            loadingPosition="start"
            onClick={() => void panel.download()}
            startIcon={<FileDownloadOutlinedIcon />}
            variant="contained"
          >
            Завантажити Excel
          </Button>
        </>
      }
      busy={busy}
      onClose={panel.close}
      open={panel.open}
      subtitle="У файлі: ID, назва, на сайті, новинка, акція"
      title="Експорт товарів в Excel"
      viewerActions
    >
      {panel.error ? <Alert severity="error">{panel.error}</Alert> : null}
      <SectionCard title="Які товари вивантажити">
        <ProductExportScopeField
          disabled={busy}
          onChange={selection.changeScope}
          value={selection.scope}
        />
        {selection.scope === 'all' ? null : categoriesError ? (
          <Alert severity="error">Не вдалося завантажити категорії. Оновіть сторінку.</Alert>
        ) : categoriesLoading ? (
          <Typography color="text.secondary" variant="body2">
            Завантаження категорій…
          </Typography>
        ) : (
          <ProductExportCategories {...selection.categories} disabled={busy} />
        )}
      </SectionCard>
    </AdminEditPanel>
  );
}
