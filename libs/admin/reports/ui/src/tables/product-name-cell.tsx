import { Stack, Typography } from '@mui/material';

interface ProductNameCellProps {
  name: string;
  /** Code of the linked admin product; a missing link is the only thing marked. */
  code: string | null;
}

/** Report name of a product and «Код N» under it, or «Не звʼязано» when no admin product is linked. */
export function ProductNameCell({ code, name }: ProductNameCellProps) {
  return (
    <Stack spacing={0.25} sx={{ minWidth: 220 }}>
      <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }} variant="body2">
        {name}
      </Typography>
      <Typography color={code ? 'text.secondary' : 'warning.main'} variant="caption">
        {code ? `Код ${code}` : 'Не звʼязано з товаром'}
      </Typography>
    </Stack>
  );
}
