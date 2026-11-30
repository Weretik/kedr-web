import { Box, Checkbox, ListItemText, MenuItem, Select, Typography } from '@mui/material';

import { fromStatusOptions, productStatusOptions, toStatusOptions } from './products-status-filter';

import type {
  ProductStatusFilterChange,
  ProductStatusFlags,
  ProductStatusOption,
} from './products-status-filter';

interface ProductsStatusFilterHeaderProps {
  value: ProductStatusFlags;
  onChange: (flags: ProductStatusFilterChange) => void;
}

/** Multi-select header filter: any combination of availability, sale and novelty. */
export function ProductsStatusFilterHeader({ value, onChange }: ProductsStatusFilterHeaderProps) {
  const selected = toStatusOptions(value);
  return (
    <Box sx={{ alignItems: 'center', display: 'flex', flexDirection: 'column', width: '100%' }}>
      <Typography variant="caption">Статус</Typography>
      <Select<ProductStatusOption[]>
        displayEmpty
        inputProps={{ 'aria-label': 'Фільтр Статус' }}
        multiple
        onChange={(event) => {
          const next = event.target.value as ProductStatusOption[] | string;
          onChange(
            fromStatusOptions(
              typeof next === 'string' ? (next.split(',') as ProductStatusOption[]) : next,
              selected,
            ),
          );
        }}
        onClick={(event) => event.stopPropagation()}
        renderValue={(options) =>
          options.length === 0
            ? 'Усі'
            : productStatusOptions
                .filter((option) => options.includes(option.value))
                .map((option) => option.label)
                .join(' + ')
        }
        size="small"
        sx={{ fontSize: '0.75rem', height: 28, width: '100%' }}
        value={selected}
      >
        {productStatusOptions.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            <Checkbox checked={selected.includes(option.value)} size="small" />
            <ListItemText primary={option.label} />
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}
