import { formatPieces, shortMonthYear } from '@admin/reports/model';
import { List, ListItem, ListItemText, Typography } from '@mui/material';

import type { StockProductBuyer } from '@admin/reports/model';

/** Who takes the product: a short list, the biggest buyer first (spec R-34). */
export function ProductBuyers({ buyers }: { buyers: readonly StockProductBuyer[] }) {
  if (buyers.length === 0)
    return (
      <Typography color="text.secondary" variant="body2">
        За 24 місяці ніхто не купував.
      </Typography>
    );
  return (
    <List dense disablePadding>
      {buyers.map((buyer) => (
        <ListItem disableGutters key={buyer.name}>
          <ListItemText
            primary={buyer.name}
            secondary={`${formatPieces(buyer.quantity)} · востаннє ${shortMonthYear(buyer.lastMonth)}`}
          />
        </ListItem>
      ))}
    </List>
  );
}
