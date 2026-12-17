import { SearchField as AdminSearchField } from '@admin/shared/ui';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/** «Пошук» of a report: the Admin search box with a magnifier, across the whole row. */
export function SearchField({ onChange, placeholder = 'Назва або код', value }: SearchFieldProps) {
  return (
    <AdminSearchField
      fullWidth
      label="Пошук"
      onChange={onChange}
      placeholder={placeholder}
      size="small"
      value={value}
    />
  );
}
