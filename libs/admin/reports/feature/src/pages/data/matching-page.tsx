import { matchingLists } from '@admin/reports/model';
import { ReportToolbar, SearchField } from '@admin/reports/ui';
import { AdminPageHeader } from '@admin/shared/ui';
import { Box, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { CodeLinksView } from '../../components/matching/code-links-view';
import { CodesView } from '../../components/matching/codes-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';
import { useCodeLinks } from '../../hooks/stock-checks/use-code-links';
import { useCodesWithoutProduct } from '../../hooks/stock-checks/use-codes-without-product';

import type { MatchingList } from '@admin/reports/model';

/** A red count with white digits: readable on the white and on the chosen green part of the switch. */
const Count = ({ value }: { value: number | undefined }) =>
  value ? (
    <Box
      component="b"
      sx={{
        bgcolor: 'error.main',
        borderRadius: 1,
        color: 'common.white',
        fontSize: '0.75rem',
        lineHeight: '20px',
        minWidth: 20,
        ml: 1,
        px: 0.75,
      }}
    >
      {value}
    </Box>
  ) : null;

/**
 * «Зіставлення» (spec admin/reports/003 R-37): one panel on top with «Продажі без пари | Коди без
 * товару» (`list`); the search of the open list on its own row under it (owner 2026-12-17).
 */
export function MatchingPage() {
  const [list, setList] = useAddressValue<MatchingList>('list', matchingLists, 'names');
  const names = useCodeLinks();
  const codes = useCodesWithoutProduct();
  const open = list === 'names' ? names : codes;
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Зіставлення" />
      <ReportToolbar
        search={
          <SearchField
            onChange={open.setSearch}
            placeholder={list === 'names' ? 'Назва з продажів' : 'Код або назва'}
            value={open.search}
          />
        }
      >
        <ToggleButtonGroup
          aria-label="Який список"
          exclusive
          onChange={(_event, value: MatchingList | null) => value && setList(value)}
          size="small"
          value={list}
        >
          <ToggleButton value="names">
            Продажі без пари
            <Count value={names.query.data?.unmatched} />
          </ToggleButton>
          <ToggleButton value="codes">
            Коди без товару
            <Count value={codes.query.data?.total} />
          </ToggleButton>
        </ToggleButtonGroup>
      </ReportToolbar>
      {list === 'names' ? <CodeLinksView view={names} /> : <CodesView view={codes} />}
    </Stack>
  );
}
