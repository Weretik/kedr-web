import { Stack, Typography } from '@mui/material';

interface ProductNameCellProps {
  name: string;
  /** Code of the linked admin product; a missing link is the only thing marked. */
  code: string | null;
  /** What a missing link says; a buyer is linked to a client, not a product. */
  missingText?: string;
  /** Narrow tables (two columns side by side) need less room for the name. */
  minWidth?: number;
}

/** Report name of a product and «Код N» under it, or «Не звʼязано» when no admin product is linked. */
export function ProductNameCell({
  code,
  minWidth = 220,
  missingText = 'Не звʼязано з товаром',
  name,
}: ProductNameCellProps) {
  return (
    <Stack spacing={0.25} sx={{ minWidth }}>
      <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }} variant="body2">
        {name}
      </Typography>
      <Typography color={code ? 'text.secondary' : 'warning.main'} variant="caption">
        {code ? `Код ${code}` : missingText}
      </Typography>
    </Stack>
  );
}
