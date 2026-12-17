import { Box, Stack, Typography } from '@mui/material';

export interface ChartLegendItem {
  label: string;
  color: string;
  /** A dashed line: «зазвичай» or the running month scaled to a whole month. */
  dashed?: boolean;
  /** A dotted line: the median. */
  dotted?: boolean;
}

/** A legend that draws each line as it looks on the chart, solid or dashed. */
export function ChartLegend({ items }: { items: readonly ChartLegendItem[] }) {
  return (
    <Stack
      direction="row"
      sx={{ columnGap: 2.5, flexWrap: 'wrap', justifyContent: 'center', rowGap: 0.5 }}
    >
      {items.map((item) => (
        <Stack direction="row" key={item.label} spacing={0.75} sx={{ alignItems: 'center' }}>
          <Box
            sx={{
              borderTop: `2px ${item.dotted ? 'dotted' : item.dashed ? 'dashed' : 'solid'} ${item.color}`,
              width: 22,
            }}
          />
          <Typography color="text.secondary" variant="body2">
            {item.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
