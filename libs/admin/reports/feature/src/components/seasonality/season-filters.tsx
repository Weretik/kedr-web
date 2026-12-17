import { ReportToolbar, SearchField, ToolbarPlate } from '@admin/reports/ui';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';

import type { SeasonView } from '@admin/reports/model';

interface SeasonFiltersProps {
  /** «2025 + 2026»: always every whole month, no period choice (spec R-22). */
  dataYears: string;
  view: SeasonView;
  onViewChange: (value: SeasonView) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

/** One panel: «Сезонні | Усі товари», the search and the plate «дані: 2025 + 2026». */
export function SeasonFilters(props: SeasonFiltersProps) {
  return (
    <ReportToolbar
      plate={props.dataYears ? <ToolbarPlate>{`дані: ${props.dataYears}`}</ToolbarPlate> : null}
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
      <SearchField onChange={props.onSearchChange} value={props.search} />
    </ReportToolbar>
  );
}
