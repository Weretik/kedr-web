import { ReportToolbar, SearchField } from '@admin/reports/ui';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { SeasonView } from '@admin/reports/model';

interface SeasonFiltersProps {
  /** «2025 – 2026»: always every whole month, no period choice (spec R-22). */
  dataYears: string;
  view: SeasonView;
  onViewChange: (value: SeasonView) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

/** The note «Дані: 2025 – 2026.», the panel «Сезонні | Усі товари» and the search under it. */
export function SeasonFilters(props: SeasonFiltersProps) {
  return (
    <ReportToolbar
      note={props.dataYears ? `Дані: ${props.dataYears}.` : null}
      search={<SearchField onChange={props.onSearchChange} value={props.search} />}
    >
      <ToggleButtonGroup
        aria-label="Які товари"
        exclusive
        onChange={(_event, value: SeasonView | null) => value && props.onViewChange(value)}
        size="small"
        value={props.view}
      >
        <ToggleButton value="seasonal">Сезонні</ToggleButton>
        <ToggleButton value="all">Усі товари</ToggleButton>
      </ToggleButtonGroup>
    </ReportToolbar>
  );
}
