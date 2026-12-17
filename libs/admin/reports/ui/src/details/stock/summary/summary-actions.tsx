import { summaryActionText } from '@admin/reports/model';
import { SectionCard } from '@admin/shared/ui';
import { Box, Link, Stack, Typography } from '@mui/material';

import { stockToneColor } from '../../../components/cards/tone-chip';
import { Appear } from '../../../components/motion/appear';

import type { StockSummary, SummaryTarget } from '@admin/reports/model';

const targetLabels: Record<SummaryTarget, string> = {
  slow: 'Залежі',
  over: 'Закупки',
  under: 'Не докупили',
  discrepancies: 'Розбіжності',
  matching: 'Зіставлення',
};

interface SummaryActionsProps {
  summary: StockSummary;
  title: string;
  hrefs: Record<SummaryTarget, string>;
}

/** «Що вирішити»: numbered decisions, the biggest money first, each opens its list (R-28). */
export function SummaryActions({ hrefs, summary, title }: SummaryActionsProps) {
  if (summary.actions.length === 0) return null;
  return (
    <SectionCard title={title}>
      <Typography color="text.secondary" variant="body2">
        Найбільші гроші зверху. Кожен пункт відкриває список товарів.
      </Typography>
      <Stack divider={<Box sx={{ borderBottom: 1, borderColor: 'divider' }} />} spacing={2}>
        {summary.actions.map((action, index) => {
          const text = summaryActionText(action);
          const color = stockToneColor[text.tone];
          return (
            <Appear key={action.kind} order={index}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
                <Box
                  sx={(theme) => ({
                    bgcolor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.text.primary} 6%, transparent)`,
                    borderRadius: 2.5,
                    color,
                    display: 'grid',
                    flex: 'none',
                    fontWeight: 800,
                    height: 34,
                    placeItems: 'center',
                    width: 34,
                  })}
                >
                  {index + 1}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 800 }}>{text.title}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {text.text}
                  </Typography>
                </Box>
                <Box sx={{ minWidth: 120, textAlign: 'right' }}>
                  <Typography sx={{ color, fontWeight: 800 }} variant="h6">
                    {text.figure}
                  </Typography>
                  <Link href={hrefs[text.target]} sx={{ fontWeight: 700 }} variant="body2">
                    {targetLabels[text.target]} →
                  </Link>
                </Box>
              </Stack>
            </Appear>
          );
        })}
      </Stack>
    </SectionCard>
  );
}
