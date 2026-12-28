import { siteModelDocumentType } from '@admin/site-models/model';
import { Button } from '@mui/material';

import type { ButtonProps } from '@mui/material';
import type { ChangeEvent } from 'react';

interface PdfFileButtonProps extends Pick<
  ButtonProps,
  'children' | 'disabled' | 'size' | 'startIcon' | 'variant'
> {
  onPick: (file: File) => void;
}

/** A button that opens the file picker for one PDF. */
export function PdfFileButton({ children, onPick, ...button }: PdfFileButtonProps) {
  const pick = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset so choosing the same file again still fires a change.
    event.target.value = '';
    if (file) onPick(file);
  };

  return (
    <Button component="label" {...button}>
      {children}
      <input accept={siteModelDocumentType} hidden onChange={pick} type="file" />
    </Button>
  );
}
