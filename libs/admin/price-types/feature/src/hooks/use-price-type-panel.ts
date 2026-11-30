import { useSetPriceTypeCurrencyMutation } from '@admin/price-types/data-access';
import { useState } from 'react';

import { priceTypeErrorMessage } from '../errors/price-type-error-message';

import type { PriceType } from '@admin/price-types/model';
import type { Currency } from '@admin/shared/money';

interface OpenPanel {
  priceType: PriceType;
  mode: 'view' | 'edit';
}

/** The right panel of «Типи цін» (closed, viewing, or editing one type) and its save with a pending lock. */
export function usePriceTypePanel() {
  const [setCurrency, saving] = useSetPriceTypeCurrencyMutation();
  const [panel, setPanel] = useState<OpenPanel | null>(null);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string | null>(null);

  const open = (priceType: PriceType, mode: OpenPanel['mode']) => {
    setError(undefined);
    setPanel({ priceType, mode });
  };
  const close = () => {
    if (saving.isLoading) return;
    setError(undefined);
    setPanel(null);
  };
  const save = async (currency: Currency) => {
    if (!panel || saving.isLoading) return;
    setError(undefined);
    try {
      const saved = await setCurrency({ priceTypeId: panel.priceType.id, currency }).unwrap();
      setPanel(null);
      setNotice(`Валюту типу ціни «${saved.name}» змінено на ${saved.currency}.`);
    } catch (cause) {
      setError(priceTypeErrorMessage(cause));
    }
  };

  return {
    panel,
    error,
    notice,
    saving: saving.isLoading,
    view: (priceType: PriceType) => open(priceType, 'view'),
    edit: (priceType: PriceType) => open(priceType, 'edit'),
    close,
    save,
    clearNotice: () => setNotice(null),
  };
}
