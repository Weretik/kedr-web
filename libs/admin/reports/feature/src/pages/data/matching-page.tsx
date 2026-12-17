import { matchingLists } from '@admin/reports/model';
import { AdminPageHeader } from '@admin/shared/ui';
import { Box, Stack, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { CodeLinksView } from '../../components/matching/code-links-view';
import { CodesView } from '../../components/matching/codes-view';
import { useAddressValue } from '../../hooks/page-state/use-address-value';
import { useCodeLinks } from '../../hooks/stock-checks/use-code-links';
import { useCodesWithoutProduct } from '../../hooks/stock-checks/use-codes-without-product';

import type { MatchingList } from '@admin/reports/model';

const Count = ({ value }: { value: number | undefined }) =>
  value ? (
    <Box component="b" sx={{ color: 'error.main', ml: 1 }}>
      {value}
    </Box>
  ) : null;

/** «Зіставлення» (spec admin/reports/003 R-37): «Продажі без пари | Коди без товару» as `list`. */
export function MatchingPage() {
  const [list, setList] = useAddressValue<MatchingList>('list', matchingLists, 'names');
  const names = useCodeLinks();
  const codes = useCodesWithoutProduct();
  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader
        actions={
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
        }
        title="Зіставлення"
      />
      {list === 'names' ? <CodeLinksView view={names} /> : <CodesView view={codes} />}
    </Stack>
  );
}
