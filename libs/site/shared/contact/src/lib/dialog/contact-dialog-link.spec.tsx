import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

import { ContactDialogLink } from './contact-dialog-link';

const props = {
  locale: 'uk' as const,
  phone: { display: '(068) 713-50-49', e164: '+380687135049' },
  links: { telegram: 'https://t.me/+380687135049', viber: 'viber://chat?number=%2B380687135049' },
  hours: ['Пн–Пт 9:00–16:00'],
};

function setPointer(coarse: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: coarse && query === '(pointer: coarse)',
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  })) as unknown as typeof window.matchMedia;
}

afterEach(cleanup);

describe('ContactDialogLink', () => {
  it('stays a tel: link and opens no window on a touch device', () => {
    setPointer(true);
    render(<ContactDialogLink {...props}>Зв’язатися з менеджером</ContactDialogLink>);
    const link = screen.getByRole('link', { name: 'Зв’язатися з менеджером' });
    expect(link.getAttribute('href')).toBe('tel:+380687135049');
    fireEvent.click(link);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the contacts window on a computer with number, messengers, and hours', async () => {
    setPointer(false);
    render(<ContactDialogLink {...props}>Зв’язатися з менеджером</ContactDialogLink>);
    const link = screen.getByRole('link', { name: 'Зв’язатися з менеджером' });
    link.focus();
    expect(fireEvent.click(link)).toBe(false);
    const dialog = screen.getByRole('dialog', { name: 'Зв’яжіться з нами' });
    expect(dialog.textContent).toContain('(068) 713-50-49');
    expect(dialog.textContent).toContain('Пн–Пт 9:00–16:00');
    expect(screen.getByRole('link', { name: 'Telegram' }).getAttribute('href')).toBe(
      props.links.telegram,
    );
    expect(screen.getByRole('link', { name: 'Viber' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Закрити' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(link));
  });

  it('copies the number and confirms it', async () => {
    setPointer(false);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<ContactDialogLink {...props}>Зв’язатися</ContactDialogLink>);
    fireEvent.click(screen.getByRole('link', { name: 'Зв’язатися' }));
    fireEvent.click(screen.getByRole('button', { name: 'Скопіювати' }));
    await waitFor(() => expect(screen.getByRole('status').textContent).toBe('Номер скопійовано'));
    expect(writeText).toHaveBeenCalledWith('+380687135049');
  });

  it('hides a messenger without a link and shows the number when copying fails', async () => {
    setPointer(false);
    Object.assign(navigator, { clipboard: undefined });
    render(
      <ContactDialogLink {...props} links={{ telegram: '', viber: '' }} hours={[]}>
        Зв’язатися
      </ContactDialogLink>,
    );
    fireEvent.click(screen.getByRole('link', { name: 'Зв’язатися' }));
    expect(screen.queryByRole('link', { name: 'Telegram' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Скопіювати' }));
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('+380687135049'));
  });
});
