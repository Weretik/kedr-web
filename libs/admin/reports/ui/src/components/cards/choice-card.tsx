import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';

import type { ReactNode } from 'react';

export type ChoiceTone = 'good' | 'bad' | 'neutral';

interface ChoiceCardProps {
  label: string;
  /** The small count chip, «214 товарів». */
  chip?: string;
  /** The big figure, «+96 210 $». */
  value: string;
  /** Red or green only where the meaning is bad or good (R-24). */
  tone?: ChoiceTone;
  note?: ReactNode;
  /** The card that filters the table: outlined in green. */
  selected?: boolean;
  onSelect?: () => void;
}

const toneColor = { good: 'success.main', bad: 'error.main', neutral: 'text.primary' } as const;

/** A figure card of the insight pages; clicking it chooses the rows of the table below. */
export function ChoiceCard({
  chip,
  label,
  note,
  onSelect,
  selected = false,
  tone = 'neutral',
  value,
}: ChoiceCardProps) {
  const body = (
    <CardContent>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Typography color="text.secondary" variant="subtitle2">
          {label}
        </Typography>
        {chip ? <Chip label={chip} size="small" sx={{ fontWeight: 700 }} /> : null}
      </Stack>
      <Typography color={toneColor[tone]} sx={{ fontWeight: 800, mt: 1 }} variant="h5">
        {value}
      </Typography>
      {note ? (
        <Typography color="text.secondary" component="div" variant="body2">
          {note}
        </Typography>
      ) : null}
    </CardContent>
  );

  return (
    <Card
      sx={(theme) => ({
        borderColor: selected ? 'primary.main' : undefined,
        borderWidth: selected ? 2 : 1,
        bgcolor: selected
          ? `color-mix(in srgb, ${(theme.vars ?? theme).palette.primary.main} 8%, transparent)`
          : undefined,
        transition: theme.transitions.create(['border-color', 'background-color']),
      })}
      variant="outlined"
    >
      {onSelect ? (
        <CardActionArea aria-pressed={selected} onClick={onSelect} sx={{ height: '100%' }}>
          {body}
        </CardActionArea>
      ) : (
        body
      )}
    </Card>
  );
}

/** Four cards in a row on wide screens, two on phones. */
export function ChoiceCardGrid({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}
    >
      {children}
    </Box>
  );
}
