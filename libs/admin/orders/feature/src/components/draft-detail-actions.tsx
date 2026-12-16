import { CanDelete, CanEdit } from '@admin/shared/access';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { Button } from '@mui/material';

interface DraftDetailActionsProps {
  onEdit: () => void;
  onReuse: () => void;
  onDelete: () => void;
}

/** «Редагувати», «Оформити на основі» and «Видалити» of a draft, each shown by the role's rights. */
export function DraftDetailActions({ onDelete, onEdit, onReuse }: DraftDetailActionsProps) {
  return (
    <>
      <CanEdit>
        <Button onClick={onEdit} startIcon={<EditOutlinedIcon />} variant="outlined">
          Редагувати
        </Button>
        <Button
          onClick={onReuse}
          startIcon={<ShoppingCartCheckoutIcon />}
          variant="contained"
          sx={{ color: 'common.white' }}
        >
          Оформити на основі
        </Button>
      </CanEdit>
      <CanDelete>
        <Button
          color="error"
          onClick={onDelete}
          startIcon={<DeleteOutlineIcon />}
          variant="outlined"
        >
          Видалити
        </Button>
      </CanDelete>
    </>
  );
}
