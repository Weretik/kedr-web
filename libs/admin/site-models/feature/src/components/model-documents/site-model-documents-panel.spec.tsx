import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SiteModelDocumentsPanel } from './site-model-documents-panel';

const api = vi.hoisted(() => ({ documents: vi.fn(), upload: vi.fn(), save: vi.fn() }));

vi.mock('@admin/site-models/data-access', () => ({
  useGetSiteModelQuery: () => ({ data: { name: 'Замок KEDR' } }),
  useGetSiteModelDocumentsQuery: api.documents,
  useUploadSiteModelDocumentFileMutation: () => [api.upload],
  useSetSiteModelDocumentsMutation: () => [api.save],
}));

const saved = (id: number, titleUk: string) => ({
  id,
  fileId: id + 10,
  titleUk,
  titleRu: '',
  fileName: `${id}.pdf`,
  sizeBytes: 2048,
  url: '',
});
const ok = (value: unknown) => ({ unwrap: () => Promise.resolve(value) });
const fails = (status: number) => ({ unwrap: () => Promise.reject({ status }) });
const pdf = () => new File(['%PDF-'], 'n.pdf', { type: 'application/pdf' });

function renderPanel() {
  const onClose = vi.fn();
  const onNotice = vi.fn();
  render(<SiteModelDocumentsPanel modelId={5} onClose={onClose} onNotice={onNotice} open />);
  return { onClose, onNotice };
}
const pickNew = (file: File) =>
  fireEvent.change(screen.getByText('Додати файл').querySelector('input')!, {
    target: { files: [file] },
  });
const titles = () => screen.getAllByLabelText(/Назва українською/) as HTMLInputElement[];
const clickSave = () => fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

describe('SiteModelDocumentsPanel', () => {
  beforeEach(() => {
    api.documents.mockReset().mockReturnValue({
      data: { version: 3, items: [saved(1, 'Паспорт'), saved(2, 'Схема')] },
    });
    api.upload.mockReset().mockReturnValue(ok({ fileId: 77, fileName: 'n.pdf', sizeBytes: 5 }));
    api.save.mockReset().mockReturnValue(ok({}));
  });

  it('uploads a new file only on save and sends the whole list in its new order (SC-01)', async () => {
    const { onClose, onNotice } = renderPanel();
    fireEvent.click(screen.getByRole('button', { name: 'Вище: Схема' }));
    pickNew(pdf());
    fireEvent.change(titles()[2], { target: { value: 'Сертифікат' } });
    expect(api.upload).not.toHaveBeenCalled();
    clickSave();
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(api.save).toHaveBeenCalledWith({
      modelId: 5,
      version: 3,
      items: [
        { id: 2, fileId: 12, titleUk: 'Схема', titleRu: '' },
        { id: 1, fileId: 11, titleUk: 'Паспорт', titleRu: '' },
        { id: null, fileId: 77, titleUk: 'Сертифікат', titleRu: '' },
      ],
    });
    expect(onNotice).toHaveBeenCalledWith('Документи збережено');
  });

  it('does not save without a Ukrainian title (SC-02)', () => {
    renderPanel();
    pickNew(pdf());
    clickSave();
    expect(screen.getByText('Напишіть назву українською.')).toBeTruthy();
    expect(api.upload).not.toHaveBeenCalled();
  });

  it('refuses a file that is not a PDF (SC-02)', () => {
    renderPanel();
    pickNew(new File(['x'], 'photo.png', { type: 'image/png' }));
    expect(screen.getByText('photo.png: Оберіть файл PDF.')).toBeTruthy();
    expect(titles()).toHaveLength(2);
  });

  it('after a failed save sends the uploaded file no second time (SC-03)', async () => {
    api.save.mockReturnValueOnce(fails(500));
    const { onClose } = renderPanel();
    pickNew(pdf());
    fireEvent.change(titles()[2], { target: { value: 'Сертифікат' } });
    clickSave();
    expect(await screen.findByText('Не вдалося зберегти. Спробуйте ще раз.')).toBeTruthy();
    clickSave();
    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(api.upload).toHaveBeenCalledTimes(1);
    expect(api.save).toHaveBeenCalledTimes(2);
  });

  it('keeps the edits on a conflict and drops them with «Скасувати» (SC-04)', async () => {
    api.save.mockReturnValue(fails(409));
    const { onClose } = renderPanel();
    fireEvent.click(screen.getByRole('button', { name: 'Видалити: Схема' }));
    clickSave();
    expect(await screen.findByText(/вже змінив інший користувач/)).toBeTruthy();
    expect(titles()).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Скасувати' }));
    expect(onClose).toHaveBeenCalled();
    expect(titles()).toHaveLength(2);
  });
});
