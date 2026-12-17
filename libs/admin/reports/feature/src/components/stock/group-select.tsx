import { MenuItem, TextField } from '@mui/material';

interface GroupSelectProps {
  groups: readonly string[];
  value: string;
  onChange: (group: string) => void;
}

/** «Група» of a «Склад» panel: «Усі групи» or one movement group without its «KEDR » prefix. */
export function GroupSelect({ groups, onChange, value }: GroupSelectProps) {
  return (
    <TextField
      label="Група"
      onChange={(event) => onChange(event.target.value)}
      select
      size="small"
      sx={{ minWidth: 200 }}
      value={value}
    >
      <MenuItem value="">Усі групи</MenuItem>
      {groups.map((group) => (
        <MenuItem key={group} value={group}>
          {group.replace(/^KEDR /, '')}
        </MenuItem>
      ))}
    </TextField>
  );
}
