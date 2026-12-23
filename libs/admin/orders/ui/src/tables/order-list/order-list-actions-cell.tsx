import { CanDelete, CanEdit } from '@admin/shared/access';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { IconButton, Stack, Tooltip } from '@mui/material';

import type { DraftSummary, OrderSummary } from '@admin/orders/model';

export interface OrderListActions {
  onView: (id: number) => void;
  onEdit?: (id: number) => void;
  onDelete?: (row: DraftSummary) => void;
  /** Opens the site order an order was made from; without it the «З сайту» column is hidden. */
  onOpenSiteOrder?: (siteOrderId: string) => void;
}

export function OrderListActionsCell({
  row,
  orders,
  actions: { onView, onEdit, onDelete },
}: {
  row: OrderSummary | DraftSummary;
  orders: boolean;
  actions: OrderListActions;
}) {
  const id = orders ? (row as OrderSummary).orderId : (row as DraftSummary).draftId;
  const label = orders ? (row as OrderSummary).orderNumber : (row as DraftSummary).title;
  return (
    <Stack direction="row" sx={{ alignItems: 'center', height: '100%', justifyContent: 'center' }}>
      <Tooltip title="Переглянути">
        <IconButton aria-label={`Переглянути ${label}`} onClick={() => onView(id)} size="small">
          <VisibilityOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      {!orders && onEdit && (
        <CanEdit>
          <Tooltip title="Редагувати">
            <IconButton
              aria-label={`Редагувати ${label}`}
              onClick={() => onEdit?.(id)}
              size="small"
            >
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </CanEdit>
      )}
      {!orders && onDelete && (
        <CanDelete>
          <Tooltip title="Видалити">
            <IconButton
              aria-label={`Видалити ${label}`}
              onClick={() => onDelete?.(row as DraftSummary)}
              size="small"
            >
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </CanDelete>
      )}
    </Stack>
  );
}
