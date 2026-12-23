import { useSectionAccess } from '@admin/shared/access';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import { Box, Drawer, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { useId } from 'react';

import type { FormEvent, ReactNode } from 'react';

interface AdminEditPanelProps {
  open: boolean;
  /** What is edited, for example «Редагування категорії». */
  title: string;
  /** The entity name, so the panel says which row it edits. */
  subtitle?: ReactNode;
  /** While a save runs the panel cannot be closed. */
  busy?: boolean;
  onClose: () => void;
  /** Buttons of a panel that holds one form («Скасувати», «Зберегти»); pinned to the bottom. */
  actions?: ReactNode;
  /** The buttons only read data (a download), so a view-only role keeps them. */
  viewerActions?: boolean;
  /** Makes the panel one form, so Enter and a submit button in `actions` send it. */
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
}

/**
 * The one place where an entity is edited: a panel on the right over the list or the detail page.
 * Sections inside save on their own; the page behind stays read-only. Without the section's edit
 * permission the bottom buttons are hidden.
 */
export function AdminEditPanel({
  actions,
  busy = false,
  children,
  onClose,
  onSubmit,
  open,
  subtitle,
  title,
  viewerActions = false,
}: AdminEditPanelProps) {
  const titleId = useId();
  // A role that may only view the section gets no save buttons and no form to send.
  const { canEdit } = useSectionAccess();
  const submit = canEdit ? onSubmit : undefined;

  return (
    <Drawer
      anchor="right"
      onClose={busy ? undefined : onClose}
      open={open}
      slotProps={{
        paper: {
          'aria-labelledby': titleId,
          role: 'dialog',
          sx: { bgcolor: 'background.default', width: { xs: '100%', sm: 560, lg: 640 } },
        },
      }}
    >
      <Box
        component={submit ? 'form' : 'div'}
        noValidate={submit ? true : undefined}
        onSubmit={submit}
        sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: 'flex-start',
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            justifyContent: 'space-between',
            position: 'sticky',
            px: 3,
            py: 2,
            top: 0,
            zIndex: 1,
          }}
        >
          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Typography component="h2" id={titleId} variant="h6">
              {title}
            </Typography>
            {subtitle ? (
              <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }} variant="body2">
                {subtitle}
              </Typography>
            ) : null}
          </Stack>
          <Tooltip title="Закрити">
            <span>
              <IconButton aria-label="Закрити панель" disabled={busy} onClick={onClose}>
                <CloseOutlinedIcon />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
        <Box sx={{ alignContent: 'start', display: 'grid', flex: 1, gap: 2, p: { xs: 2, sm: 3 } }}>
          {children}
        </Box>
        {actions && (canEdit || viewerActions) ? (
          <Stack
            direction="row"
            spacing={1}
            sx={{
              bgcolor: 'background.paper',
              borderTop: 1,
              borderColor: 'divider',
              bottom: 0,
              justifyContent: 'flex-end',
              position: 'sticky',
              px: 3,
              py: 1.5,
              zIndex: 1,
            }}
          >
            {actions}
          </Stack>
        ) : null}
      </Box>
    </Drawer>
  );
}
