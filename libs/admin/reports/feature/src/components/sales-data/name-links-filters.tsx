import { nameLinkKindLabels } from '@admin/reports/model';
import { ReportToolbar, SearchField } from '@admin/reports/ui';
import { FormControlLabel, Switch, ToggleButton, ToggleButtonGroup } from '@mui/material';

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

/**
 * The one panel under the title (owner 2026-12-17: no «Ще»): «Товари | Покупці» and «Лише не
 * звʼязані» (on by default), each its own field; the name search on its own row under the panel.
 */
export function NameLinksFilters({
  kind,
  onKindChange,
  onOnlyUnlinkedChange,
  onSearchChange,
  onlyUnlinked,
  search,
}: NameLinksFiltersProps) {
  return (
    <ReportToolbar
      search={
        <SearchField onChange={onSearchChange} placeholder="Назва зі звіту 1С" value={search} />
      }
    >
      <ToggleButtonGroup
        aria-label="Товари або покупці"
        exclusive
        onChange={(_event, value: NameLinkKind | null) => value && onKindChange(value)}
        size="small"
        value={kind}
      >
        {kinds.map((item) => (
          <ToggleButton key={item} value={item}>
            {nameLinkKindLabels[item]}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <FormControlLabel
        control={
          <Switch
            checked={onlyUnlinked}
            onChange={(event) => onOnlyUnlinkedChange(event.target.checked)}
          />
        }
        label="Лише не звʼязані"
      />
    </ReportToolbar>
  );
}
