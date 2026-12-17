import { salesBuyersLimit } from '@admin/reports/model';
import { Autocomplete, TextField } from '@mui/material';

import { FirstBuyersPaper } from './first-buyers-paper';

import type { SalesBuyer } from '@admin/reports/model';

interface BuyerPickerProps {
  value: SalesBuyer | null;
  onChange: (value: SalesBuyer | null) => void;
  search: string;
  onSearchChange: (value: string) => void;
  options: readonly SalesBuyer[];
  loading: boolean;
  placeholder: string;
  /** Wide on «Що запропонувати», where the buyer is the only field. */
  flex?: number;
}

/** «Покупець»: the buyers of the uploaded sales with a search by name. */
export function BuyerPicker(props: BuyerPickerProps) {
  return (
    <Autocomplete
      filterOptions={(options) => options}
      getOptionLabel={(option) => option.name}
      inputValue={props.search}
      isOptionEqualToValue={(option, value) => option.key === value.key}
      loading={props.loading}
      noOptionsText="Покупця не знайдено"
      onChange={(_event, value) => props.onChange(value)}
      onInputChange={(_event, value) => props.onSearchChange(value)}
      options={props.options}
      renderInput={(params) => (
        <TextField {...params} label="Покупець" placeholder={props.placeholder} />
      )}
      size="small"
      slots={props.options.length >= salesBuyersLimit ? { paper: FirstBuyersPaper } : {}}
      sx={{ flex: props.flex ?? 1 }}
      value={props.value}
    />
  );
}
