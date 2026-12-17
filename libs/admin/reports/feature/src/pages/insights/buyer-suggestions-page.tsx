import { StoppedTable, SuggestionFigures, SuggestionsTable, Appear } from '@admin/reports/ui';
import { AdminPageHeader, SectionCard } from '@admin/shared/ui';
import { Box, Stack, Typography } from '@mui/material';

import { InsightRequestState } from '../../components/insights/insight-request-state';
import { BuyerPicker } from '../../components/sales-data/buyer-picker';
import { useBuyerSuggestions } from '../../hooks/insights/use-buyer-suggestions';

/** «Що запропонувати» (spec R-23, concept 5-offer): what similar buyers take and this one does not. */
export function BuyerSuggestionsPage() {
  const view = useBuyerSuggestions();
  const { data, error, isError, isFetching, refetch } = view.report;
  const current = data && data.key === view.buyer?.key ? data : undefined;

  return (
    <Stack component="section" spacing={3}>
      <AdminPageHeader title="Що запропонувати" />
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { md: 'center' } }}
      >
        <BuyerPicker
          flex={1}
          loading={view.buyersLoading}
          onChange={view.setBuyer}
          onSearchChange={view.setSearch}
          options={view.options}
          placeholder="Почніть вводити назву"
          search={view.search}
          value={view.buyer}
        />
        <Typography color="textSecondary" sx={{ whiteSpace: 'nowrap' }} variant="body2">
          Дані: останні 12 місяців
        </Typography>
      </Stack>
      {!view.buyer ? (
        <Typography color="textSecondary">Виберіть покупця.</Typography>
      ) : isError || !current ? (
        <InsightRequestState
          error={error}
          isError={isError}
          notFound="Цей покупець не купував за останні 12 місяців."
          onRetry={() => void refetch()}
        />
      ) : (
        <Stack
          key={current.key}
          spacing={3}
          sx={{ opacity: isFetching ? 0.6 : 1, transition: 'opacity 200ms' }}
        >
          <Appear>
            <SuggestionFigures value={current} />
          </Appear>
          <Appear order={1}>
            <Box
              sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' } }}
            >
              <SectionCard title="Беруть схожі, а він ні">
                <SuggestionsTable rows={current.suggestions} />
              </SectionCard>
              <SectionCard title="Перестав брати">
                <StoppedTable rows={current.stopped} />
              </SectionCard>
            </Box>
          </Appear>
        </Stack>
      )}
    </Stack>
  );
}
