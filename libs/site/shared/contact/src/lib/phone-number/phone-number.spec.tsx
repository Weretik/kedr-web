import { cleanup, fireEvent, render } from '@testing-library/react';

import { PhoneNumber } from './phone-number';

const gtag = vi.fn();
beforeEach(() => {
  gtag.mockClear();
  window.gtag = gtag;
});
afterEach(() => {
  cleanup();
  delete window.gtag;
  delete document.documentElement.dataset['phoneShown'];
});

describe('PhoneNumber', () => {
  it('keeps only the full number in the page text and gives the hidden form to the stylesheet', () => {
    const { container } = render(<PhoneNumber display="068 713 5049" />);
    expect(container.textContent).toBe('068 713 5049');
    const masked = container.querySelector('[data-phone-masked]')!;
    expect(masked.getAttribute('data-phone-masked')).toBe('068 713 …');
    expect(masked.hasAttribute('data-compact')).toBe(false);
  });

  it('marks a tight row for the short label', () => {
    const { container } = render(<PhoneNumber display="068 713 5049" compact />);
    expect(container.querySelector('[data-phone-masked][data-compact]')).not.toBeNull();
  });

  it('opens every number of the page on the first click and does not follow the link', () => {
    const onLink = vi.fn();
    const { container } = render(
      <a href="tel:+380687135049" onClick={onLink}>
        <PhoneNumber display="068 713 5049" />
      </a>,
    );
    const followed = fireEvent.click(container.querySelector('[data-phone-masked]')!);
    expect(followed).toBe(false);
    expect(onLink).not.toHaveBeenCalled();
    expect(document.documentElement.dataset['phoneShown']).toBe('true');
    expect(gtag).toHaveBeenCalledExactlyOnceWith('event', 'show_phone', {});
  });
});
