import { nameLinkKindLabels } from '@admin/reports/model';
import { FormControlLabel, Stack, Switch, Tab, Tabs, TextField } from '@mui/material';

import type { NameLinkKind } from '@admin/reports/model';

interface NameLinksFiltersProps {
  kind: NameLinkKind;
  onKindChange: (value: NameLinkKind) => void;
  onlyUnlinked: boolean;
  onOnlyUnlinkedChange: (value: boolean) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

const kinds: NameLinkKind[] = ['product', 'buyer'];

/** «Товари / Покупці», «Лише не звʼязані» and the name search. */
export function NameLinksFilters({
  kind,
  onKindChange,
  onOnlyUnlinkedChange,
  onSearchChange,
  onlyUnlinked,
  search,
}: NameLinksFiltersProps) {
  return (
    <Stack spacing={2}>
      <Tabs onChange={(_event, value: NameLinkKind) => onKindChange(value)} value={kind}>
        {kinds.map((item) => (
          <Tab key={item} label={nameLinkKindLabels[item]} value={item} />
        ))}
      </Tabs>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ alignItems: { sm: 'center' } }}
      >
        <TextField
          label="Пошук назви"
          onChange={(event) => onSearchChange(event.target.value)}
          sx={{ flex: 1 }}
          value={search}
        />
        <FormControlLabel
          control={
            <Switch
              checked={onlyUnlinked}
              onChange={(event) => onOnlyUnlinkedChange(event.target.checked)}
            />
          }
          label="Лише не звʼязані"
        />
      </Stack>
    </Stack>
  );
}
