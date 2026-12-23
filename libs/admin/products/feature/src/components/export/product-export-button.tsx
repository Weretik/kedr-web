import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import { Button } from '@mui/material';

import { ProductExportPanel } from './product-export-panel';
import { useProductExport } from '../../hooks/export/use-product-export';

import type { ProductCategoryOption } from '@admin/products/model';

interface ProductExportButtonProps {
  /** The category list the page already loads for its filter. */
  categoriesQuery: {
    data?: readonly ProductCategoryOption[];
    isError: boolean;
    isLoading: boolean;
  };
  /** The category the list is filtered by; the panel opens with it ticked. */
  categoryId?: number;
}

const noCategories: readonly ProductCategoryOption[] = [];

/** «Експорт в Excel» in the «Каталог товарів» header; opens the export panel. */
export function ProductExportButton({ categoriesQuery, categoryId }: ProductExportButtonProps) {
  const panel = useProductExport(categoriesQuery.data ?? noCategories);

  return (
    <>
      <Button
        onClick={() => panel.start(categoryId)}
        startIcon={<FileDownloadOutlinedIcon />}
        sx={{ minHeight: 44 }}
        variant="outlined"
      >
        Експорт в Excel
      </Button>
      <ProductExportPanel
        categoriesError={categoriesQuery.isError}
        categoriesLoading={categoriesQuery.isLoading}
        panel={panel}
      />
    </>
  );
}
