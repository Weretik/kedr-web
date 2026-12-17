import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { InputAdornment, TextField } from '@mui/material';

import type { TextFieldProps } from '@mui/material';

type SearchFieldProps = Omit<TextFieldProps, 'onChange' | 'value'> & {
  value: string;
  onChange: (value: string) => void;
};

/**
 * Every search box of Admin: a magnifier at the start (owner 2026-12-17), so a search never looks
 * like an ordinary text field. Other props go to the MUI `TextField`.
 */
export function SearchField({ onChange, slotProps, value, ...props }: SearchFieldProps) {
  return (
    <TextField
      {...props}
      onChange={(event) => onChange(event.target.value)}
      slotProps={{
        ...slotProps,
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchOutlinedIcon aria-hidden="true" fontSize="small" />
            </InputAdornment>
          ),
        },
      }}
      type="search"
      value={value}
    />
  );
}
