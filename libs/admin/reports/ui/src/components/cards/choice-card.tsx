import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material';

import { softGlow } from '../motion/report-motion';

import type { ReactNode } from 'react';

export type ChoiceTone = 'good' | 'bad' | 'warn' | 'info' | 'neutral';

interface ChoiceCardProps {
  /** The card name; a class square may stand before it. */
  label: ReactNode;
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
  /** A problem the owner should see: the frame glows softly (spec admin/reports/003 R-27). */
  attention?: boolean;
}

const toneColor = {
  good: 'success.main',
  bad: 'error.main',
  warn: 'warning.main',
  info: 'info.main',
  neutral: 'text.primary',
} as const;

/** A figure card of the insight pages; clicking it chooses the rows of the table below. */
export function ChoiceCard({
  attention = false,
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
        <Typography
          color="text.secondary"
          component="div"
          sx={{ alignItems: 'center', display: 'flex', gap: 1 }}
          variant="subtitle2"
        >
          {label}
        </Typography>
        {chip ? <Chip label={chip} size="small" sx={{ fontWeight: 700 }} /> : null}
      </Stack>
      <Typography
        color={toneColor[tone]}
        sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800, mt: 1, whiteSpace: 'nowrap' }}
        variant="h5"
      >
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
        ...(attention && {
          '--glow-color': `color-mix(in srgb, ${(theme.vars ?? theme).palette.error.main} 30%, transparent)`,
          animation: `${softGlow} 2.4s ease-in-out infinite`,
          borderColor: 'error.main',
        }),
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
