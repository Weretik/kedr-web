import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { SalesUploadCard } from './sales-upload-card';

describe('SalesUploadCard', () => {
  it('passes the chosen file and uploads only once a file is chosen', () => {
    const onChooseFile = vi.fn();
    const onUpload = vi.fn();
    const { rerender } = render(
      <SalesUploadCard
        file={null}
        onChooseFile={onChooseFile}
        onUpload={onUpload}
        uploading={false}
      />,
    );

    expect(screen.getByRole('button', { name: 'Завантажити' }).hasAttribute('disabled')).toBe(true);
    const file = new File(['x'], 'Листопад.xlsx');
    fireEvent.change(screen.getByLabelText('Файл звіту продажів'), { target: { files: [file] } });
    expect(onChooseFile).toHaveBeenCalledWith(file);

    rerender(
      <SalesUploadCard
        file={file}
        onChooseFile={onChooseFile}
        onUpload={onUpload}
        uploading={false}
      />,
    );
    expect(screen.getByText('Листопад.xlsx')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Завантажити' }));
    expect(onUpload).toHaveBeenCalledOnce();
  });
});
