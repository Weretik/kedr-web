import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NameLinksPage } from './name-links-page';

const api = vi.hoisted(() => ({
  links: vi.fn(),
  candidates: vi.fn(),
  link: vi.fn(),
  mark: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetNameLinksQuery: api.links,
  useGetLinkCandidatesQuery: api.candidates,
  useLinkNameMutation: () => [api.link, { isLoading: false }],
  useMarkNameNotInAdminMutation: () => [api.mark, { isLoading: false }],
}));

const row = {
  key: 'ручка а (шт.)',
  name: 'Ручка А (шт.)',
  lines: 4,
  targetCode: null,
  targetName: null,
  isManual: false,
  notInAdmin: false,
};

describe('NameLinksPage', () => {
  beforeEach(() => {
    api.links
      .mockReset()
      .mockReturnValue({ data: { items: [row], page: 1, pageSize: 50, total: 1 }, isError: false });
    api.candidates
      .mockReset()
      .mockReturnValue({ data: [{ code: '101', name: 'Ручка А' }], isFetching: false });
    api.link.mockReset().mockReturnValue({ unwrap: () => Promise.resolve() });
    api.mark.mockReset().mockReturnValue({ unwrap: () => Promise.resolve() });
  });

  it('lists unlinked products first', () => {
    render(<NameLinksPage />);

    expect(api.links).toHaveBeenLastCalledWith(
      expect.objectContaining({ kind: 'product', onlyUnlinked: true, page: 1 }),
    );
    expect(screen.getByText('Назв: 1')).toBeTruthy();
  });

  it('keeps «Товари | Покупці» and «Лише не звʼязані» in the panel and the search under it (owner 2026-12-17)', () => {
    render(<NameLinksPage />);

    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(panel.firstElementChild).toBe(
      within(panel).getByRole('group', { name: 'Товари або покупці' }),
    );
    expect(screen.queryByRole('tab')).toBeNull();
    expect(within(panel).queryByRole('searchbox')).toBeNull();
    const search = screen.getByRole('searchbox', { name: 'Пошук' });
    fireEvent.change(search, { target: { value: 'Ручка' } });
    expect(search).toHaveProperty('value', 'Ручка');

    fireEvent.click(within(panel).getByLabelText('Лише не звʼязані'));
    expect(api.links).toHaveBeenLastCalledWith(
      expect.objectContaining({ onlyUnlinked: false, page: 1 }),
    );
    fireEvent.click(within(panel).getByLabelText('Лише не звʼязані'));
    expect(api.links).toHaveBeenLastCalledWith(expect.objectContaining({ onlyUnlinked: true }));
  });

  it('pages the names with the admin rows-per-page control', () => {
    api.links.mockReturnValue({
      data: { items: [row], page: 1, pageSize: 50, total: 120 },
      isError: false,
    });
    render(<NameLinksPage />);

    expect(screen.getByText(/1–50 (з|of) 120/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /next|наступн/i }));
    expect(api.links).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2, pageSize: 50 }));
  });

  it('links a name in the side panel, searching without the unit', async () => {
    render(<NameLinksPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Звʼязати «Ручка А (шт.)»' }));
    expect(
      (screen.getByLabelText('Пошук товару за назвою або кодом') as HTMLInputElement).value,
    ).toBe('Ручка А');
    fireEvent.click(screen.getByLabelText('Ручка А · 101'));
    fireEvent.click(screen.getByRole('button', { name: 'Зберегти' }));

    await waitFor(() =>
      expect(api.link).toHaveBeenCalledWith({
        kind: 'product',
        name: 'Ручка А (шт.)',
        targetCode: '101',
      }),
    );
    expect(await screen.findByText('«Ручка А (шт.)» звʼязано.')).toBeTruthy();
  });

  it('switches to buyers', () => {
    render(<NameLinksPage />);

    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));

    expect(api.links).toHaveBeenLastCalledWith(expect.objectContaining({ kind: 'buyer' }));
  });

  it('marks a buyer that 1C does not send', async () => {
    render(<NameLinksPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Покупці' }));

    fireEvent.click(screen.getByRole('button', { name: 'Звʼязати «Ручка А (шт.)»' }));
    fireEvent.click(screen.getByRole('button', { name: 'Немає на сайті' }));

    await waitFor(() => expect(api.mark).toHaveBeenCalledWith({ name: 'Ручка А (шт.)' }));
    expect(
      await screen.findByText('«Ручка А (шт.)» позначено: немає на сайті, 1С не передає.'),
    ).toBeTruthy();
  });
});
