import { useMediaPicker } from '@admin/media/data-access';
import { useState } from 'react';

import type { RichTextPicture } from '@admin/shared/ui';

type InsertPicture = (picture: RichTextPicture) => void;

/** The media library picker of the description editor; the picture is described by the model name for search. */
export function useDescriptionPicturePicker(modelName: string) {
  const [insert, setInsert] = useState<InsertPicture | null>(null);
  const picker = useMediaPicker((file) =>
    insert?.({
      alt: modelName,
      fileId: file.id,
      height: file.height,
      url: file.url,
      width: file.width,
    }),
  );

  return {
    picker,
    pick: (next: InsertPicture) => {
      setInsert(() => next);
      picker.onOpen();
    },
  };
}
