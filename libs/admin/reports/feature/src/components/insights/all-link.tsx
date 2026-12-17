import { Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

/** «Усі →»: opens another report page; build `to` with `periodLink` so it keeps the period (R-18). */
export function AllLink({ to }: { to: string }) {
  return (
    <Button component={RouterLink} size="small" to={to} variant="outlined">
      Усі →
    </Button>
  );
}
