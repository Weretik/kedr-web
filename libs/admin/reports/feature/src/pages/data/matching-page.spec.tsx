import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { MatchingPage } from './matching-page';
import { answer } from '../../testing/stock-fixtures';

const api = vi.hoisted(() => ({ links: vi.fn(), codes: vi.fn(), link: vi.fn() }));

vi.mock('@admin/reports/data-access', () => ({
  useGetStockCodeLinksQuery: api.links,
  useGetCodesWithoutProductQuery: api.codes,
  useLinkStockCodeMutation: () => [api.link, { isLoading: false }],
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
  });

  it('links a sales name to the suggested code (SC-25)', async () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Так, це він' }));
    await waitFor(() => expect(api.link).toHaveBeenCalledWith({ name: row.name, code: '1201' }));
    expect(await screen.findByText(/рахується на код 1201/)).toBeTruthy();
  });

  it('opens the codes the catalog does not know (SC-26)', () => {
    show();
    fireEvent.click(screen.getByRole('button', { name: /Коди без товару/ }));
    expect(screen.getByText('Немає в адмінці')).toBeTruthy();
  });

  it('says why a link failed', async () => {
    api.link.mockReturnValue({ unwrap: () => Promise.reject({ code: 'NotFound' }) });
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Так, це він' }));
    expect(await screen.findByText('Такого коду немає в русі товарів.')).toBeTruthy();
  });
});
