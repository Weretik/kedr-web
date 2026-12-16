import { Autocomplete, Stack, TextField } from '@mui/material';

import type { SalesBuyer } from '@admin/reports/model';

interface SalesFiltersProps {
  product: string;
  onProductChange: (value: string) => void;
  buyer: SalesBuyer | null;
  onBuyerChange: (value: SalesBuyer | null) => void;
  buyerSearch: string;
  onBuyerSearchChange: (value: string) => void;
  buyerOptions: readonly SalesBuyer[];
  buyersLoading: boolean;
}

/** Product search and buyer filter of «Продажі по місяцях» (spec reports/001 R-5). */
export function SalesFilters({
  buyer,
  buyerOptions,
  buyerSearch,
  buyersLoading,
  onBuyerChange,
  onBuyerSearchChange,
  onProductChange,
  product,
}: SalesFiltersProps) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <TextField
        label="Товар"
        onChange={(event) => onProductChange(event.target.value)}
        placeholder="Частина назви"
        sx={{ flex: 1 }}
        value={product}
      />
      <Autocomplete
        filterOptions={(options) => options}
        getOptionLabel={(option) => option.name}
        inputValue={buyerSearch}
        isOptionEqualToValue={(option, value) => option.key === value.key}
        loading={buyersLoading}
        noOptionsText="Покупця не знайдено"
        onChange={(_event, value) => onBuyerChange(value)}
        onInputChange={(_event, value) => onBuyerSearchChange(value)}
        options={buyerOptions}
        renderInput={(params) => (
          <TextField {...params} label="Покупець" placeholder="Усі покупці" />
        )}
        sx={{ flex: 1 }}
        value={buyer}
      />
    </Stack>
  );
}
