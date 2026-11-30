import { render, screen } from '@testing-library/react';

import { CurrencyPill } from './currency-pill';

describe('CurrencyPill', () => {
  it('shows the sign and the code of the currency', () => {
    render(<CurrencyPill currency="USD" />);
    expect(screen.getByText('$ USD')).toBeTruthy();
  });

  it('can show the Ukrainian name instead of the code', () => {
    render(<CurrencyPill currency="UAH" named />);
    expect(screen.getByText('₴ Гривня')).toBeTruthy();
  });
});
