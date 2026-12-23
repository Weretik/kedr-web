import { FormControlLabel, Radio, RadioGroup } from '@mui/material';

import type { ProductExportScope } from '@admin/products/model';

interface ProductExportScopeFieldProps {
  value: ProductExportScope;
  disabled: boolean;
  onChange: (scope: ProductExportScope) => void;
}

/** «Усі товари» or «Вибрані категорії». */
export function ProductExportScopeField({
  disabled,
  onChange,
  value,
}: ProductExportScopeFieldProps) {
  return (
    <RadioGroup
      aria-label="Які товари вивантажити"
      onChange={(_event, scope) => onChange(scope as ProductExportScope)}
      value={value}
    >
      <FormControlLabel control={<Radio />} disabled={disabled} label="Усі товари" value="all" />
      <FormControlLabel
        control={<Radio />}
        disabled={disabled}
        label="Вибрані категорії"
        value="categories"
      />
    </RadioGroup>
  );
}
