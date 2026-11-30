import { currencyChangeNote } from '@admin/price-types/model';
import { currencies, currencyName, currencySymbol } from '@admin/shared/money';
import { AdminEditPanel, CurrencyPill, DetailField, DetailFieldList } from '@admin/shared/ui';
import { Alert, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';

import type { PriceType } from '@admin/price-types/model';
import type { Currency } from '@admin/shared/money';

interface PriceTypePanelProps {
  priceType: PriceType;
  mode: 'view' | 'edit';
  canEdit: boolean;
  saving: boolean;
  error?: string;
  onEdit: () => void;
  onClose: () => void;
  onSave: (currency: Currency) => void;
}

/** One price type in the right panel: read-only with «Редагувати», or the currency choice. */
export function PriceTypePanel({
  priceType,
  mode,
  canEdit,
  saving,
  error,
  onEdit,
  onClose,
  onSave,
}: PriceTypePanelProps) {
  const [currency, setCurrency] = useState<Currency>(priceType.currency);
  const editing = mode === 'edit';
  const change = editing ? currencyChangeNote(priceType, currency) : null;
  return (
    <AdminEditPanel
      actions={
        editing ? (
          <>
            <Button disabled={saving} onClick={onClose}>
              Скасувати
            </Button>
            <Button
              disabled={saving || currency === priceType.currency}
              type="submit"
              variant="contained"
            >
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
              if (!saving && currency !== priceType.currency) onSave(currency);
            }
          : undefined
      }
      open
      subtitle={priceType.name}
      title={editing ? 'Редагування типу ціни' : 'Тип ціни'}
    >
      <Stack spacing={2}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <DetailFieldList>
          <DetailField label="ID" value={String(priceType.id)} />
          <DetailField label="Назва з 1С" value={priceType.name} />
          {!editing && (
            <DetailField label="Валюта" value={<CurrencyPill currency={priceType.currency} />} />
          )}
        </DetailFieldList>
        {editing && (
          <TextField
            disabled={saving}
            label="Валюта"
            onChange={(event) => setCurrency(event.target.value as Currency)}
            select
            value={currency}
          >
            {currencies.map((code) => (
              <MenuItem key={code} value={code}>
                {`${currencySymbol(code)} ${currencyName(code)} (${code})`}
              </MenuItem>
            ))}
          </TextField>
        )}
        {change && <Alert severity="info">{change}</Alert>}
        <Typography color="text.secondary" variant="body2">
          1С не передає валюту: усі ціни цього типу вважаються в обраній валюті. Суми не
          перераховуються. Замовлення в різних валютах оформлюються окремо.
        </Typography>
      </Stack>
    </AdminEditPanel>
  );
}
