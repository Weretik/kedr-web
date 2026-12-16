import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductSiteVisibilitySection } from './product-site-visibility-section';

const api = vi.hoisted(() => ({
  save: vi.fn(),
  refresh: vi.fn(),
  details: { exportToSite: false, exportToSiteOneC: true, siteVisibility: 'hidden' },
}));

vi.mock('@admin/products/data-access', () => ({
  useGetAdminProductDetailsQuery: () => ({ data: api.details, isLoading: false, isError: false }),
  useSetProductSiteVisibilityMutation: () => [api.save, { isLoading: false }],
}));

vi.mock('@admin/site-refresh/data-access', () => ({
  useRefreshSiteMutation: () => [api.refresh, {}],
}));

const checked = (name: string) => (screen.getByRole('radio', { name }) as HTMLInputElement).checked;

describe('ProductSiteVisibilitySection', () => {
  beforeEach(() => {
    api.save.mockReset();
    api.refresh.mockReset();
  });

  it('shows the three options with the current choice and the 1C value (SC-002)', () => {
    render(<ProductSiteVisibilitySection productId={731} productSlug="zamok-731" />);

    expect(checked('Як в 1С (так)')).toBe(false);
    expect(checked('Так')).toBe(false);
    expect(checked('Ні')).toBe(true);
  });

  it('saves the chosen option at once and says so (SC-002)', async () => {
    api.save.mockReturnValue({ unwrap: () => Promise.resolve({}) });
    render(<ProductSiteVisibilitySection productId={731} productSlug="zamok-731" />);

    fireEvent.click(screen.getByRole('radio', { name: 'Так' }));

    expect(api.save).toHaveBeenCalledWith({ id: 731, siteVisibility: 'shown' });
    expect(await screen.findByText('Збережено')).toBeTruthy();
    expect(api.refresh).toHaveBeenCalledTimes(1);
  });

  it('shows an error and keeps the previous option when the save fails (SC-003)', async () => {
    api.save.mockReturnValue({ unwrap: () => Promise.reject(new Error('down')) });
    render(<ProductSiteVisibilitySection productId={731} productSlug="zamok-731" />);

    fireEvent.click(screen.getByRole('radio', { name: 'Так' }));

    expect(await screen.findByText('Не вдалося зберегти. Спробуйте ще раз.')).toBeTruthy();
    await waitFor(() => expect(checked('Ні')).toBe(true));
  });
});
