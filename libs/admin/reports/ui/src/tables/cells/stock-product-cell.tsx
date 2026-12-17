import { Stack, Typography } from '@mui/material';

interface StockProductCellProps {
  name: string;
  code: string;
  /** The 1C group, shown without the «KEDR » prefix. */
  group?: string | null;
  minWidth?: number;
}

/** A movement product: its name, and «7319 · Циліндри серії GWK» under it (concept 02-slow). */
export function StockProductCell({ code, group, minWidth = 220, name }: StockProductCellProps) {
  const groupText = group ? ` · ${group.replace(/^KEDR /, '')}` : '';
  return (
    <Stack spacing={0.25} sx={{ maxWidth: 340, minWidth }}>
      <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }} variant="body2">
        {name.replace(' (шт.)', '')}
      </Typography>
      <Typography color="text.secondary" variant="caption">
        {code}
        {groupText}
      </Typography>
    </Stack>
  );
}
