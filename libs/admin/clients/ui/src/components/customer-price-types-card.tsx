import { DetailField, DetailFieldList, SectionCard } from '@admin/shared/ui';
import { Divider } from '@mui/material';

import { PriceTypeValue } from './price-type-value';

import type { CustomerDetail } from '@admin/clients/model';
import type { Currency } from '@admin/shared/money';

type CategoryPriceType = CustomerDetail['categoryPriceTypes'][number];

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
