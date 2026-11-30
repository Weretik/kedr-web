import { CurrencyPill, DetailField, DetailFieldList, SectionCard } from '@admin/shared/ui';
import { Divider, Stack } from '@mui/material';

import type { CustomerDetail } from '@admin/clients/model';
import type { Currency } from '@admin/shared/money';

type CategoryPriceType = CustomerDetail['categoryPriceTypes'][number];

/** A price type name with its currency, so the manager sees why a product is in dollars. */
function PriceTypeValue({ name, currency }: { name: string | null; currency: Currency | null }) {
  return (
    <Stack
      component="span"
      direction="row"
      spacing={1}
      sx={{ alignItems: 'center', flexWrap: 'wrap' }}
    >
      <span>{name ?? 'Назва недоступна'}</span>
      {currency && <CurrencyPill currency={currency} />}
    </Stack>
  );
}

export function CustomerPriceTypesCard({
  categoryPriceTypes,
  defaultPriceTypeName,
  defaultPriceTypeCurrency,
}: {
  categoryPriceTypes: readonly CategoryPriceType[];
  defaultPriceTypeName: string | null;
  defaultPriceTypeCurrency: Currency | null;
}) {
  return (
    <SectionCard title="Типи цін">
      <DetailFieldList>
        <DetailField
          label="За замовчуванням"
          value={<PriceTypeValue currency={defaultPriceTypeCurrency} name={defaultPriceTypeName} />}
        />
      </DetailFieldList>
      {categoryPriceTypes.length > 0 && (
        <>
          <Divider />
          <DetailFieldList>
            {categoryPriceTypes.map(
              ({ categoryId, categoryName, priceTypeId, priceTypeName, priceTypeCurrency }) => (
                <DetailField
                  key={`${categoryId}-${priceTypeId}`}
                  label={`${categoryName ?? 'Назва недоступна'} · ID ${categoryId}`}
                  value={<PriceTypeValue currency={priceTypeCurrency} name={priceTypeName} />}
                />
              ),
            )}
          </DetailFieldList>
        </>
      )}
    </SectionCard>
  );
}
