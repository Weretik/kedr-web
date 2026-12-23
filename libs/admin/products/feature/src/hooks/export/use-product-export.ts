import { downloadProductExport } from '@admin/products/data-access';
import { useState } from 'react';

import { useProductExportSelection } from './use-product-export-selection';
import { productExportFileName, saveProductExport } from '../../model/product-export-file';
import { exportErrorMessage } from '../../model/product-export-text';

import type { ProductCategoryOption } from '@admin/products/model';

/**
 * The «Експорт товарів в Excel» panel. It stays open after a download, so several files can be made one after
 * another; one download runs at a time.
 */
export function useProductExport(categories: readonly ProductCategoryOption[]) {
  const selection = useProductExportSelection(categories);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ready = selection.scope === 'all' || selection.productCount > 0;

  const download = async () => {
    if (busy || !ready) return;
    setBusy(true);
    setError(null);
    try {
      const file = await downloadProductExport(selection.categoryIds);
      saveProductExport(file, productExportFileName(new Date()));
    } catch (failure) {
      setError(exportErrorMessage(failure));
    } finally {
      setBusy(false);
    }
  };

  return {
    selection,
    open,
    start: (categoryId: number | undefined) => {
      selection.reset(categoryId);
      setError(null);
      setOpen(true);
    },
    close: () => setOpen(false),
    busy,
    ready,
    error,
    download,
  };
}

export type ProductExportController = ReturnType<typeof useProductExport>;
