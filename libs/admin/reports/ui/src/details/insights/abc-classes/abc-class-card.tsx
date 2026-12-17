import { abcClassLabels, formatDollars, formatRowCount, formatShare } from '@admin/reports/model';
import { ButtonBase, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

import { AbcClassBadge } from './abc-class-badge';
import { reportEase, riseIn } from '../../../components/motion/report-motion';

import type { AbcClassSummary, AbcSubject } from '@admin/reports/model';

interface AbcClassCardProps {
  summary: AbcClassSummary;
  subject: AbcSubject;
  selected: boolean;
  onSelect: () => void;
  order: number;
}

/** One class: badge and name, the row count, «80 % обороту» large and the dollars small. */
export function AbcClassCard({ onSelect, order, selected, subject, summary }: AbcClassCardProps) {
  return (
    <ButtonBase
      aria-selected={selected}
      onClick={onSelect}
      role="tab"
      sx={(theme) => ({
        animation: `${riseIn} 300ms ${reportEase} ${order * 60}ms both`,
        bgcolor: selected ? alpha(theme.palette.primary.main, 0.06) : 'background.paper',
        border: 1,
        borderColor: selected ? 'primary.main' : 'divider',
        borderRadius: 2,
        boxShadow: selected ? `inset 0 0 0 1px ${theme.palette.primary.main}` : 'none',
        display: 'block',
        px: 2.25,
        py: 1.75,
        textAlign: 'left',
        transition: 'background-color 200ms, border-color 200ms, box-shadow 200ms, transform 200ms',
        '&:hover': { borderColor: 'primary.main', transform: 'translateY(-1px)' },
      })}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <AbcClassBadge value={summary.class} />
        <Typography color="textSecondary" sx={{ flex: 1 }} variant="body2">
          {abcClassLabels[summary.class]}
        </Typography>
        <Typography
          sx={{ bgcolor: 'action.hover', borderRadius: 99, px: 1, py: 0.25 }}
          variant="caption"
        >
          {formatRowCount(summary.count, subject)}
        </Typography>
      </Stack>
      <Typography sx={{ fontWeight: 700, mt: 1 }} variant="h5">
        {formatShare(Math.round(summary.share))} обороту
      </Typography>
      <Typography color="textSecondary" variant="body2">
        {formatDollars(summary.turnover)}
      </Typography>
    </ButtonBase>
  );
}
