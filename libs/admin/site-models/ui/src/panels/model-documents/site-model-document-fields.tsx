import { siteModelDocumentSize, siteModelDocumentTitleMaxLength } from '@admin/site-models/model';
import ArrowDownwardOutlinedIcon from '@mui/icons-material/ArrowDownwardOutlined';
import ArrowUpwardOutlinedIcon from '@mui/icons-material/ArrowUpwardOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import UploadOutlinedIcon from '@mui/icons-material/UploadOutlined';
import { Box, Card, IconButton, Stack, TextField, Tooltip, Typography } from '@mui/material';

import { PdfFileButton } from './pdf-file-button';

export interface SiteModelDocumentFieldsValue {
  fileName: string;
  sizeBytes: number;
  titleUk: string;
  titleRu: string;
}

interface SiteModelDocumentFieldsProps {
  document: SiteModelDocumentFieldsValue;
  first: boolean;
  last: boolean;
  disabled: boolean;
  titleError?: string;
  onChange: (change: { titleUk?: string; titleRu?: string }) => void;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
  onReplace: (file: File) => void;
}

/** One file of «Документи моделі»: its place, titles, and the file itself. */
export function SiteModelDocumentFields({
  disabled,
  document,
  first,
  last,
  onChange,
  onMove,
  onRemove,
  onReplace,
  titleError,
}: SiteModelDocumentFieldsProps) {
  const name = document.titleUk.trim() || document.fileName;
  const titleLimit = { htmlInput: { maxLength: siteModelDocumentTitleMaxLength } };
  const tools = [
    { label: 'Вище', icon: <ArrowUpwardOutlinedIcon />, off: first, run: () => onMove(-1) },
    { label: 'Нижче', icon: <ArrowDownwardOutlinedIcon />, off: last, run: () => onMove(1) },
    { label: 'Видалити', icon: <DeleteOutlineOutlinedIcon />, off: false, run: onRemove },
  ];

  return (
    <Card aria-label={name} component="section" sx={{ p: 2 }} variant="outlined">
      <Stack spacing={2}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <DescriptionOutlinedIcon color="primary" />
          <Typography sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }} variant="body2">
            {document.fileName} · {siteModelDocumentSize(document.sizeBytes)}
          </Typography>
          {tools.map((tool) => (
            <Tooltip key={tool.label} title={tool.label}>
              <span>
                <IconButton
                  aria-label={`${tool.label}: ${name}`}
                  color={tool.run === onRemove ? 'error' : 'default'}
                  disabled={disabled || tool.off}
                  onClick={tool.run}
                >
                  {tool.icon}
                </IconButton>
              </span>
            </Tooltip>
          ))}
        </Stack>
        <TextField
          disabled={disabled}
          error={titleError !== undefined}
          fullWidth
          helperText={titleError}
          label="Назва українською"
          onChange={(event) => onChange({ titleUk: event.target.value })}
          required
          slotProps={titleLimit}
          value={document.titleUk}
        />
        <TextField
          disabled={disabled}
          fullWidth
          helperText="Якщо порожня, на сайті буде українська."
          label="Назва російською"
          onChange={(event) => onChange({ titleRu: event.target.value })}
          slotProps={titleLimit}
          value={document.titleRu}
        />
        <Box>
          <PdfFileButton
            disabled={disabled}
            onPick={onReplace}
            size="small"
            startIcon={<UploadOutlinedIcon />}
          >
            Замінити файл
          </PdfFileButton>
        </Box>
      </Stack>
    </Card>
  );
}
