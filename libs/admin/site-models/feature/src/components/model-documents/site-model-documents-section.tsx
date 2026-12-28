import { CanEdit } from '@admin/shared/access';
import { useGetSiteModelDocumentsQuery } from '@admin/site-models/data-access';
import { SiteModelDocumentsCard } from '@admin/site-models/ui';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { Alert, Button, Skeleton } from '@mui/material';

interface SiteModelDocumentsSectionProps {
  modelId: number;
  proposed: boolean;
  onEdit: () => void;
}

/** The tab «Документи» of the model page: read-only, edited in the panel. */
export function SiteModelDocumentsSection({
  modelId,
  onEdit,
  proposed,
}: SiteModelDocumentsSectionProps) {
  const query = useGetSiteModelDocumentsQuery(modelId);

  // Automation may still remove a proposal, so the backend takes documents only for an accepted model.
  if (proposed)
    return <Alert severity="info">Спершу погодьте модель, тоді можна додавати документи.</Alert>;
  if (query.isLoading)
    return <Skeleton aria-label="Завантаження документів" height={160} variant="rounded" />;
  if (!query.data)
    return (
      <Alert
        action={<Button onClick={() => void query.refetch()}>Повторити</Button>}
        severity="error"
      >
        Не вдалося завантажити документи.
      </Alert>
    );

  return (
    <SiteModelDocumentsCard
      action={
        <CanEdit>
          <Button onClick={onEdit} startIcon={<EditOutlinedIcon />} variant="outlined">
            Редагувати документи
          </Button>
        </CanEdit>
      }
      documents={query.data.items}
    />
  );
}
