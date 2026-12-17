import { TextField } from '@mui/material';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/** «Пошук» in the report panel: takes the free width of the row. */
export function SearchField({ onChange, placeholder = 'Назва або код', value }: SearchFieldProps) {
  return (
    <TextField
      label="Пошук"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      size="small"
      sx={{ flex: '1 1 220px', minWidth: 200 }}
      value={value}
    />
  );
}
