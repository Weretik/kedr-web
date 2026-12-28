import { useSetWarehouseDescriptionMutation } from '@admin/warehouses/data-access';
import { useState } from 'react';

import { warehouseErrorMessage } from '../errors/warehouse-error-message';

import type { Warehouse } from '@admin/warehouses/model';

interface OpenPanel {
  warehouse: Warehouse;
  mode: 'view' | 'edit';
}

/** The right panel of «Склади» (closed, viewing, or editing one warehouse) and its save with a pending lock. */
export function useWarehousePanel() {
  const [setDescription, saving] = useSetWarehouseDescriptionMutation();
  const [panel, setPanel] = useState<OpenPanel | null>(null);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string | null>(null);

  const open = (warehouse: Warehouse, mode: OpenPanel['mode']) => {
    setError(undefined);
    setPanel({ warehouse, mode });
  };
  const close = () => {
    if (!saving.isLoading) setPanel(null);
  };
  const save = async (description: string) => {
    if (!panel || saving.isLoading) return;
    setError(undefined);
    try {
      await setDescription({ warehouseId: panel.warehouse.id, description }).unwrap();
      setPanel(null);
      setNotice(`Опис складу «${panel.warehouse.name}» збережено.`);
    } catch (cause) {
      setError(warehouseErrorMessage(cause));
    }
  };

  return {
    panel,
    error,
    notice,
    saving: saving.isLoading,
    view: (warehouse: Warehouse) => open(warehouse, 'view'),
    edit: (warehouse: Warehouse) => open(warehouse, 'edit'),
    close,
    save,
    clearNotice: () => setNotice(null),
  };
}
