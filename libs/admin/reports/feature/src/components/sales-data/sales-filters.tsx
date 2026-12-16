import { Autocomplete, MenuItem, Stack, TextField } from '@mui/material';

import type { DeviationMeasure, SalesBuyer } from '@admin/reports/model';

interface SalesFiltersProps {
  years: readonly number[];
  year: number;
  onYearChange: (value: number) => void;
  measure: DeviationMeasure;
  onMeasureChange: (value: DeviationMeasure) => void;
  product: string;
  onProductChange: (value: string) => void;
  buyer: SalesBuyer | null;
  onBuyerChange: (value: SalesBuyer | null) => void;
  buyerSearch: string;
  onBuyerSearchChange: (value: string) => void;
  buyerOptions: readonly SalesBuyer[];
  buyersLoading: boolean;
}

/** One row of small fields (concept 2026-12-16): «Рік», «Показувати», «Товар», «Покупець». */
export function SalesFilters(props: SalesFiltersProps) {
  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <TextField
        label="Рік"
        onChange={(event) => props.onYearChange(Number(event.target.value))}
        select
        size="small"
        sx={{ minWidth: 120 }}
        value={props.years.includes(props.year) ? props.year : ''}
      >
        {props.years.map((year) => (
          <MenuItem key={year} value={year}>
            {year}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Показувати"
        onChange={(event) => props.onMeasureChange(event.target.value as DeviationMeasure)}
        select
        size="small"
        sx={{ minWidth: 180 }}
        value={props.measure}
      >
        <MenuItem value="turnover">Оборот, $</MenuItem>
        <MenuItem value="quantity">Кількість, шт.</MenuItem>
      </TextField>
      <TextField
        label="Товар"
        onChange={(event) => props.onProductChange(event.target.value)}
        placeholder="Частина назви"
        size="small"
        sx={{ flex: 1 }}
        value={props.product}
      />
      <Autocomplete
        filterOptions={(options) => options}
        getOptionLabel={(option) => option.name}
        inputValue={props.buyerSearch}
        isOptionEqualToValue={(option, value) => option.key === value.key}
        loading={props.buyersLoading}
        noOptionsText="Покупця не знайдено"
        onChange={(_event, value) => props.onBuyerChange(value)}
        onInputChange={(_event, value) => props.onBuyerSearchChange(value)}
        options={props.buyerOptions}
        renderInput={(params) => (
          <TextField {...params} label="Покупець" placeholder="Усі покупці" />
        )}
        size="small"
        sx={{ flex: 1 }}
        value={props.buyer}
      />
    </Stack>
  );
}
