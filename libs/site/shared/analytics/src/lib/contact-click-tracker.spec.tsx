import { cleanup, fireEvent, render } from '@testing-library/react';

import { ContactClickTracker } from './contact-click-tracker';

const gtag = vi.fn();
beforeEach(() => {
  gtag.mockClear();
  window.gtag = gtag;
});
afterEach(() => {
  cleanup();
  delete window.gtag;
});

const view = () =>
  render(
    <>
      <ContactClickTracker />
      <a href="tel:+380687135049" onClick={(event) => event.preventDefault()}>
        call
      </a>
    </>,
  );

describe('ContactClickTracker', () => {
  it('counts a contact link even when the link handles the click itself', () => {
    fireEvent.click(view().getByText('call'));
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'click_phone', {});
  });

  it('stops listening when it leaves the page', () => {
    const { unmount } = view();
    unmount();
    const link = document.body.appendChild(document.createElement('a'));
    link.href = 'mailto:info@example.com';
    fireEvent.click(link);
    link.remove();
    expect(gtag).not.toHaveBeenCalled();
  });
});
