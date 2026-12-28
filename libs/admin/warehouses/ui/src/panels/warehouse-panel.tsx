import {
  AdminEditPanel,
  CountedTextField,
  DetailField,
  DetailFieldList,
  SectionCard,
} from '@admin/shared/ui';
import { formatQuantity, warehouseDescriptionMaxLength } from '@admin/warehouses/model';
import { Alert, Button, Typography } from '@mui/material';
import { useState } from 'react';

import type { Warehouse } from '@admin/warehouses/model';

interface WarehousePanelProps {
  warehouse: Warehouse;
  mode: 'view' | 'edit';
  canEdit: boolean;
  saving: boolean;
  error?: string;
  onEdit: () => void;
  onClose: () => void;
  onSave: (description: string) => void;
}

/** One warehouse in the right panel: the 1C data read-only, and our description. */
export function WarehousePanel({
  warehouse,
  mode,
  canEdit,
  saving,
  error,
  onEdit,
  onClose,
  onSave,
}: WarehousePanelProps) {
  const [description, setDescription] = useState(warehouse.description ?? '');
  const editing = mode === 'edit';
  const length = description.trim().length;
  const changed = description.trim() !== (warehouse.description ?? '');
  const canSave = changed && !saving && length <= warehouseDescriptionMaxLength;
  return (
    <AdminEditPanel
      actions={
        editing ? (
          <>
            <Button disabled={saving} onClick={onClose}>
              Скасувати
            </Button>
            <Button disabled={!canSave} type="submit" variant="contained">
              {saving ? 'Збереження…' : 'Зберегти'}
            </Button>
          </>
        ) : (
          <>
            <Button onClick={onClose}>Закрити</Button>
            {canEdit && (
              <Button onClick={onEdit} variant="contained">
                Редагувати
              </Button>
            )}
          </>
        )
      }
      busy={saving}
      onClose={onClose}
      onSubmit={
        editing
          ? (event) => {
              event.preventDefault();
              if (canSave) onSave(description);
            }
          : undefined
      }
      open
      subtitle={warehouse.name}
      title={editing ? 'Редагування складу' : 'Склад'}
    >
      {error ? <Alert severity="error">{error}</Alert> : null}
      <SectionCard title="Дані з 1С">
        <DetailFieldList columns={2}>
          <DetailField label="Назва" value={warehouse.name} />
          <DetailField label="Код" value={warehouse.id} />
          <DetailField label="Товарів із залишком" value={formatQuantity(warehouse.productCount)} />
        </DetailFieldList>
      </SectionCard>
      <SectionCard title="Наш опис">
        {editing ? (
          <CountedTextField
            hint="1С не змінює цей текст."
            label="Опис"
            maxLength={warehouseDescriptionMaxLength}
            multiline
            onChange={setDescription}
            readOnly={saving}
            value={description}
          />
        ) : (
          <Typography
            color={warehouse.description ? 'text.primary' : 'text.secondary'}
            sx={{ overflowWrap: 'anywhere', whiteSpace: 'pre-line' }}
            variant="body2"
          >
            {warehouse.description ?? 'Опису ще немає.'}
          </Typography>
        )}
      </SectionCard>
    </AdminEditPanel>
  );
}
