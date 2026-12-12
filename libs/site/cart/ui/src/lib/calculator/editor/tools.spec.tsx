import { render, screen, fireEvent } from '@testing-library/react';

import { Tools } from './tools';

it('exposes a selectable fallback on clipboard failure', async () => {
  render(<Tools locale="uk" share={async () => 'https://example.org/#v1=1.1'} />);
  fireEvent.click(screen.getByRole('button', { name: /Поділитися/ }));
  expect(await screen.findByDisplayValue(/#v1/)).toBeTruthy();
});
