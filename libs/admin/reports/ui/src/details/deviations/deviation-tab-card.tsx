import { ButtonBase, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

import { reportEase, riseIn } from '../../components/motion/report-motion';

interface DeviationTabCardProps {
  title: string;
  count: string;
  amount: string;
  tone: 'error' | 'success' | 'neutral';
  selected: boolean;
  onSelect: () => void;
  /** Cards rise one after another on the first show. */
  order: number;
}

/** One card of «Провисання / Понаднорма / Рідкісні»: name and count on top, the money below. */
export function DeviationTabCard(props: DeviationTabCardProps) {
  const { amount, count, onSelect, order, selected, title, tone } = props;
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
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography color="textSecondary" variant="body2">
          {title}
        </Typography>
        <Typography
          sx={(theme) => ({
            bgcolor: selected ? alpha(theme.palette.primary.main, 0.14) : 'action.hover',
            borderRadius: 99,
            color: selected ? 'primary.dark' : 'text.secondary',
            px: 1,
            py: 0.25,
          })}
          variant="caption"
        >
          {count}
        </Typography>
      </Stack>
      <Typography
        color={tone === 'neutral' ? 'textPrimary' : tone}
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600, mt: 0.75 }}
        variant="h5"
      >
        {amount}
      </Typography>
    </ButtonBase>
  );
}
