import { SectionAccessProvider } from '@admin/shared/access';
import { render, screen } from '@testing-library/react';

import { RowEditAction } from './row-edit-action';

const pencil = (
  <RowEditAction label="Редагувати категорію Завіси" onEdit={() => undefined} title="Редагувати" />
);

describe('RowEditAction', () => {
  it('shows the pencil to a role that may change the section', () => {
    render(
      <SectionAccessProvider value={{ canEdit: true, canDelete: false, canEditSeo: false }}>
        {pencil}
      </SectionAccessProvider>,
    );

    expect(screen.getByRole('button', { name: 'Редагувати категорію Завіси' })).toBeTruthy();
  });

  it('hides the pencil from a role that may only view the section', () => {
    render(
      <SectionAccessProvider value={{ canEdit: false, canDelete: false, canEditSeo: false }}>
        {pencil}
      </SectionAccessProvider>,
    );

    expect(screen.queryByRole('button', { name: 'Редагувати категорію Завіси' })).toBeNull();
  });
});
