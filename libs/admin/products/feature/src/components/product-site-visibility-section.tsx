import {
  useGetAdminProductDetailsQuery,
  useSetProductSiteVisibilityMutation,
} from '@admin/products/data-access';
import { siteVisibilityOptions } from '@admin/products/model';
import { SectionCard } from '@admin/shared/ui';
import { useRefreshSiteMutation } from '@admin/site-refresh/data-access';
import { Alert, FormControlLabel, Radio, RadioGroup, Skeleton, Typography } from '@mui/material';
import { useState } from 'react';

import type { ProductSiteVisibility } from '@admin/products/model';

interface ProductSiteVisibilitySectionProps {
  productId: number;
  productSlug: string;
}

type SaveState = 'idle' | 'saved' | 'failed';

/** «Показувати на сайті» in the edit panel: as 1C, yes, or no; a choice saves at once (spec 002 R-002, R-003). */
export function ProductSiteVisibilitySection({
  productId,
  productSlug,
}: ProductSiteVisibilitySectionProps) {
  const details = useGetAdminProductDetailsQuery(productSlug);
  const [save, saving] = useSetProductSiteVisibilityMutation();
  const [refreshSite] = useRefreshSiteMutation();
  const [pending, setPending] = useState<ProductSiteVisibility | null>(null);
  const [state, setState] = useState<SaveState>('idle');

  if (!details.data)
    return (
      <SectionCard title="Показувати на сайті">
        {details.isError ? (
          <Alert severity="error">Не вдалося завантажити товар.</Alert>
        ) : (
          <Skeleton aria-label="Завантаження" height={96} variant="rounded" />
        )}
      </SectionCard>
    );

  const choose = async (siteVisibility: ProductSiteVisibility) => {
    setPending(siteVisibility);
    setState('idle');
    try {
      await save({ id: productId, siteVisibility }).unwrap();
      setState('saved');
      // The site caches the catalog for hours: drop it now so a hidden product leaves the site at once. A failure
      // here is not shown, the «Оновити сайт зараз» button stays as the manual way.
      void refreshSite();
    } catch {
      setState('failed');
    } finally {
      setPending(null);
    }
  };

  return (
    <SectionCard title="Показувати на сайті">
      <RadioGroup
        aria-label="Показувати на сайті"
        onChange={(_event, value) => void choose(value as ProductSiteVisibility)}
        value={pending ?? details.data.siteVisibility}
      >
        {siteVisibilityOptions(details.data.exportToSiteOneC).map((option) => (
          <FormControlLabel
            control={<Radio />}
            disabled={saving.isLoading || pending !== null}
            key={option.value}
            label={option.label}
            value={option.value}
          />
        ))}
      </RadioGroup>
      <Typography color="text.secondary" variant="body2">
        Ваш вибір важливіший за 1С, обмін з 1С його не змінює.
      </Typography>
      {state === 'saved' && (
        <Typography color="success.main" role="status" variant="body2">
          Збережено
        </Typography>
      )}
      {state === 'failed' && <Alert severity="error">Не вдалося зберегти. Спробуйте ще раз.</Alert>}
    </SectionCard>
  );
}
