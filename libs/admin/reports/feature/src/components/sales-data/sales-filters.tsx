import { ReportToolbar } from '@admin/reports/ui';
import { MenuItem, TextField } from '@mui/material';

import { BuyerPicker } from './buyer-picker';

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
    <ReportToolbar>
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
        sx={{ flex: '1 1 220px' }}
        value={props.product}
      />
      <BuyerPicker
        loading={props.buyersLoading}
        onChange={props.onBuyerChange}
        onSearchChange={props.onBuyerSearchChange}
        options={props.buyerOptions}
        placeholder="Усі покупці"
        search={props.buyerSearch}
        value={props.buyer}
      />
    </ReportToolbar>
  );
}
