import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { NameLinksTable } from './name-links-table';

describe('NameLinksTable', () => {
  it('marks an unlinked name and opens linking for its row', () => {
    const onLink = vi.fn();
    const row = {
      key: 'оріон тов',
      name: 'ОРІОН ТОВ',
      lines: 12,
      targetCode: null,
      targetName: null,
      isManual: false,
      notInAdmin: false,
    };
    render(<NameLinksTable kind="buyer" onLink={onLink} rows={[row]} />);

    expect(screen.getByRole('columnheader', { name: 'Клієнт в адмінці' })).toBeTruthy();
    expect(screen.getByText('Не звʼязано')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Звʼязати «ОРІОН ТОВ»' }));
    expect(onLink).toHaveBeenCalledWith(row);
  });

  it('shows the linked admin product with its code', () => {
    render(
      <NameLinksTable
        kind="product"
        onLink={vi.fn()}
        rows={[
          {
            key: 'ручка',
            name: 'Ручка',
            lines: 1,
            targetCode: '101',
            targetName: 'Ручка А',
            isManual: true,
            notInAdmin: false,
          },
        ]}
      />,
    );

    expect(screen.getByText('Ручка А · 101')).toBeTruthy();
  });

  it('shows a buyer marked as missing from the site', () => {
    render(
      <NameLinksTable
        kind="buyer"
        onLink={vi.fn()}
        rows={[
          {
            key: 'чп сидоренко',
            name: 'ЧП Сидоренко',
            lines: 3,
            targetCode: null,
            targetName: null,
            isManual: true,
            notInAdmin: true,
          },
        ]}
      />,
    );

    expect(screen.getByText('Немає на сайті — 1С не передає')).toBeTruthy();
    expect(screen.queryByText('Не звʼязано')).toBeNull();
  });
});
