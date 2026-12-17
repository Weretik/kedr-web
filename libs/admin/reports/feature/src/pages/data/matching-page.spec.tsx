import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MatchingPage } from './matching-page';
import { answer } from '../../testing/stock-fixtures';

const api = vi.hoisted(() => ({
  links: vi.fn(),
  codes: vi.fn(),
  link: vi.fn(),
  notProduct: vi.fn(),
  hide: vi.fn(),
}));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockCodeLinksQuery: api.links,
  useGetCodesWithoutProductQuery: api.codes,
  useLinkStockCodeMutation: () => [api.link, { isLoading: false }],
  useMarkNotProductMutation: () => [api.notProduct, { isLoading: false }],
  useHideStockCodeMutation: () => [api.hide, { isLoading: false }],
}));

const row = {
  name: 'Ручка Rio чорний (шт.)',
  months: 4,
  lastMonth: '2026-10-01',
  quantity: 40,
  dollars: 520,
  suggestions: [{ code: '1201', name: 'Ручка Rio чорний NO NAME (шт.)', similarity: 0.95 }],
};

const show = (address = '/reports/matching') =>
  render(
    <MemoryRouter initialEntries={[address]}>
      <MatchingPage />
    </MemoryRouter>,
  );

describe('MatchingPage', () => {
  beforeEach(() => {
    api.links.mockReset().mockReturnValue(
      answer({
        unmatched: 82,
        similar: 33,
        linked: 1161,
        items: [row],
        page: 1,
        pageSize: 50,
        total: 1,
      }),
    );
    api.codes.mockReset().mockReturnValue(
      answer({
        items: [{ code: '9001', name: 'Стенд', group: null, firstMonth: '2026-11-01', stock: 2 }],
        page: 1,
        pageSize: 50,
        total: 7,
      }),
    );
    api.link.mockReset().mockReturnValue({ unwrap: () => Promise.resolve(undefined) });
    api.notProduct.mockReset().mockReturnValue({ unwrap: () => Promise.resolve(undefined) });
    api.hide.mockReset().mockReturnValue({ unwrap: () => Promise.resolve(undefined) });
  });

  it('links a sales name to the suggested code (SC-24)', async () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Так, це він' }));
    await waitFor(() => expect(api.link).toHaveBeenCalledWith({ name: row.name, code: '1201' }));
    expect(await screen.findByText(/рахується на код 1201/)).toBeTruthy();
  });

  it('keeps the list switch in the panel and the search under it (owner 2026-12-17)', () => {
    show();
    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).getByRole('button', { name: /Продажі без пари/ })).toBeTruthy();
    expect(within(panel).queryByRole('searchbox')).toBeNull();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Пошук' }), {
      target: { value: 'Rio' },
    });
    expect(screen.getByRole('searchbox', { name: 'Пошук' })).toHaveProperty('value', 'Rio');
    fireEvent.click(within(panel).getByRole('button', { name: /Коди без товару/ }));
    expect(screen.getByRole('searchbox', { name: 'Пошук' })).toHaveProperty('value', '');
  });

  it('opens the codes the catalog does not know (SC-24)', () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: /Коди без товару/ }));
    expect(screen.getByText('Немає в адмінці')).toBeTruthy();
  });

  it('marks a sales name «Не товар»', async () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Не товар' }));
    await waitFor(() => expect(api.notProduct).toHaveBeenCalledWith({ name: row.name }));
    expect(await screen.findByText(/більше не шукає пари/)).toBeTruthy();
  });

  it('hides a code that is not needed', async () => {
    show('/reports/matching?list=codes');
    fireEvent.click(screen.getByRole('button', { name: 'Не потрібен' }));
    await waitFor(() => expect(api.hide).toHaveBeenCalledWith({ code: '9001' }));
    expect(await screen.findByText(/Код 9001 прибрано/)).toBeTruthy();
  });

  it('says why hiding a code failed', async () => {
    api.hide.mockReturnValue({ unwrap: () => Promise.reject({ code: 'NotFound' }) });
    show('/reports/matching?list=codes');
    fireEvent.click(screen.getByRole('button', { name: 'Не потрібен' }));
    expect(await screen.findByText('Такого коду немає в русі товарів.')).toBeTruthy();
  });

  it('says why a link failed', async () => {
    api.link.mockReturnValue({ unwrap: () => Promise.reject({ code: 'NotFound' }) });
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Так, це він' }));
    expect(await screen.findByText('Такого коду немає в русі товарів.')).toBeTruthy();
  });
});
