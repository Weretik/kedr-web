import { render, screen } from '@testing-library/react';

import { CanDelete, CanEdit } from './access-gates';
import { SectionAccessProvider } from './section-access-provider';

const actions = (
  <>
    <CanEdit>
      <button type="button">Редагувати</button>
    </CanEdit>
    <CanDelete>
      <button type="button">Видалити</button>
    </CanDelete>
  </>
);

describe('section access', () => {
  it('shows every action outside a section, where the backend still checks the request', () => {
    render(actions);

    expect(screen.getByRole('button', { name: 'Редагувати' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Видалити' })).toBeTruthy();
  });

  it('hides edit and delete for a role that may only view the section', () => {
    render(
      <SectionAccessProvider value={{ canEdit: false, canDelete: false, canEditSeo: false }}>
        {actions}
      </SectionAccessProvider>,
    );

    expect(screen.queryByRole('button', { name: 'Редагувати' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Видалити' })).toBeNull();
  });

  it('keeps edit but hides delete for a role that may edit without deleting', () => {
    render(
      <SectionAccessProvider value={{ canEdit: true, canDelete: false, canEditSeo: false }}>
        {actions}
      </SectionAccessProvider>,
    );

    expect(screen.getByRole('button', { name: 'Редагувати' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Видалити' })).toBeNull();
  });
});
