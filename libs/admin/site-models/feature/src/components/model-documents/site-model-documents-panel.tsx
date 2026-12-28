import { AdminEditPanel } from '@admin/shared/ui';
import { useGetSiteModelQuery } from '@admin/site-models/data-access';
import { PdfFileButton, SiteModelDocumentFields } from '@admin/site-models/ui';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { Alert, Button, Skeleton, Stack, Typography } from '@mui/material';

import { useSiteModelDocumentsEditor } from '../../hooks/model-documents/use-site-model-documents-editor';

import type { FormEvent } from 'react';

interface SiteModelDocumentsPanelProps {
  modelId: number;
  open: boolean;
  onClose: () => void;
  onNotice: (text: string) => void;
}

/** «Документи моделі»: files, their titles and order, saved together (spec admin/site-models/002). */
export function SiteModelDocumentsPanel({
  modelId,
  onClose,
  onNotice,
  open,
}: SiteModelDocumentsPanelProps) {
  const model = useGetSiteModelQuery(modelId).data;
  const editor = useSiteModelDocumentsEditor(modelId, () => {
    onNotice('Документи збережено');
    onClose();
  });
  const { drafts } = editor;
  const cancel = () => {
    editor.reset();
    onClose();
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void editor.submit();
  };

  return (
    <AdminEditPanel
      actions={
        <>
          <Button disabled={editor.saving} onClick={cancel}>
            Скасувати
          </Button>
          <Button
            disabled={!drafts.changed}
            loading={editor.saving}
            type="submit"
            variant="contained"
          >
            Зберегти
          </Button>
        </>
      }
      busy={editor.saving}
      onClose={onClose}
      onSubmit={submit}
      open={open}
      subtitle={model?.name}
      title="Документи моделі"
    >
      {editor.loadError ? (
        <Alert
          action={<Button onClick={() => void editor.retry()}>Повторити</Button>}
          severity="error"
        >
          Не вдалося завантажити документи.
        </Alert>
      ) : editor.loading ? (
        <Skeleton aria-label="Завантаження документів" height={240} variant="rounded" />
      ) : (
        <>
          {drafts.items.map((item, index) => (
            <SiteModelDocumentFields
              disabled={editor.saving}
              document={item}
              first={index === 0}
              key={item.rowId}
              last={index === drafts.items.length - 1}
              onChange={(titles) => drafts.rename(item.rowId, titles)}
              onMove={(step) => drafts.move(item.rowId, step)}
              onRemove={() => drafts.remove(item.rowId)}
              onReplace={(file) => drafts.replace(item.rowId, file)}
              titleError={editor.titleError(item)}
            />
          ))}
          <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
            <PdfFileButton
              disabled={editor.saving || !drafts.canAdd}
              onPick={drafts.add}
              startIcon={<AddOutlinedIcon />}
              variant="outlined"
            >
              Додати файл
            </PdfFileButton>
            <Typography color="text.secondary" variant="body2">
              {drafts.canAdd
                ? 'PDF до 20 МБ. Файл зможе завантажити будь-який відвідувач сайту.'
                : 'У моделі вже найбільша кількість файлів.'}
            </Typography>
          </Stack>
          {drafts.problem ? <Alert severity="error">{drafts.problem}</Alert> : null}
        </>
      )}
    </AdminEditPanel>
  );
}
