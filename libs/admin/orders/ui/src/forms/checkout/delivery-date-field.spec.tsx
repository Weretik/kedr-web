import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import dayjs from 'dayjs';
import { describe, expect, it, vi } from 'vitest';

import { DeliveryDateField } from './delivery-date-field';

async function type(date: dayjs.Dayjs) {
  const onChange = vi.fn();
  render(<DeliveryDateField disabled={false} onChange={onChange} />);
  await userEvent.click(screen.getByRole('spinbutton', { name: 'День' }));
  await userEvent.keyboard(date.format('DDMMYYYY'));
  return onChange;
}

describe('DeliveryDateField', () => {
  it('reports a chosen day without a time', async () => {
    const day = dayjs().add(3, 'day');
    const onChange = await type(day);
    expect(onChange).toHaveBeenLastCalledWith(day.format('YYYY-MM-DD'), false);
  });

  it('refuses a past day and says what to enter', async () => {
    const onChange = await type(dayjs().subtract(1, 'day'));
    expect(onChange).toHaveBeenLastCalledWith('', true);
    expect(screen.getByText('Вкажіть сьогоднішню або пізнішу дату.')).toBeTruthy();
  });
});
