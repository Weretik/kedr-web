import { MediaPickerDialog } from '@admin/media/ui';
import { SiteModelTextsCard } from '@admin/site-models/ui';

import { useDescriptionPicturePicker } from '../../hooks/model-editor/use-description-picture-picker';

import type { SiteModel, SiteModelLanguage, SiteModelTextInput } from '@admin/site-models/model';

interface SiteModelTextsSectionProps {
  model: SiteModel;
  saving: boolean;
  error: string | null;
  onSave: (language: SiteModelLanguage, text: SiteModelTextInput) => Promise<boolean>;
}

/** «SEO та опис» with the media library for the pictures of the description. */
export function SiteModelTextsSection({ model, ...card }: SiteModelTextsSectionProps) {
  const { pick, picker } = useDescriptionPicturePicker(model.name);

  return (
    <>
      <SiteModelTextsCard {...card} model={model} onPickPicture={pick} />
      <MediaPickerDialog
        error={picker.error}
        files={picker.files}
        loading={picker.loading}
        multiple={false}
        onCancel={picker.onCancel}
        onConfirm={picker.onConfirm}
        onPageChange={picker.onPageChange}
        onRetry={picker.onRetry}
        onSearchChange={picker.onSearchChange}
        open={picker.open}
        page={picker.page}
        pageCount={picker.pageCount}
        search={picker.search}
        title="Фото для опису з медіатеки"
      />
    </>
  );
}
