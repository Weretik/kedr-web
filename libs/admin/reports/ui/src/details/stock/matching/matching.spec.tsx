import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { CodeLinksTable } from './code-links-table';
import { CodesTable } from './codes-table';
import { MatchingCards } from './matching-cards';

import type { CodeLinkRow } from '@admin/reports/model';

const row: CodeLinkRow = {
  name: 'Ручка Rio чорний (шт.)',
  months: 4,
  lastMonth: '2026-10-01',
  quantity: 40,
  dollars: 520,
  suggestions: [{ code: '1201', name: 'Ручка Rio білий (шт.)', similarity: 0.93 }],
};

describe('MatchingCards', () => {
  it('shows the three counts', () => {
    render(
      <MatchingCards
        report={{
          unmatched: 82,
          similar: 33,
          linked: 1161,
          items: [],
          page: 1,
          pageSize: 50,
          total: 0,
        }}
      />,
    );
    expect(screen.getByText('82')).toBeTruthy();
    expect(screen.getByText('1 161')).toBeTruthy();
  });
});

describe('CodeLinksTable', () => {
  it('marks the other words and warns about another color', () => {
    render(
      <CodeLinksTable
        onConfirm={vi.fn()}
        onNotProduct={vi.fn()}
        onOther={vi.fn()}
        pending={false}
        rows={[row]}
      />,
    );
    expect(screen.getByText('білий')).toBeTruthy();
    expect(screen.getByText(/інший колір або покриття/)).toBeTruthy();
    expect(screen.getByText('93 %')).toBeTruthy();
  });

  it('links the name, opens the choice or marks it «Не товар», and waits while saving', () => {
    const onConfirm = vi.fn();
    const onOther = vi.fn();
    const onNotProduct = vi.fn();
    const props = { onConfirm, onNotProduct, onOther, rows: [row] };
    const { rerender } = render(<CodeLinksTable {...props} pending={false} />);
    fireEvent.click(screen.getByRole('button', { name: 'Так, це він' }));
    fireEvent.click(screen.getByRole('button', { name: 'Інший…' }));
    fireEvent.click(screen.getByRole('button', { name: 'Не товар' }));
    expect(onConfirm).toHaveBeenCalledWith(row, '1201');
    expect(onOther).toHaveBeenCalledWith(row);
    expect(onNotProduct).toHaveBeenCalledWith(row);
    rerender(<CodeLinksTable {...props} pending />);
    expect(screen.getByRole('button', { name: 'Так, це він' })).toHaveProperty('disabled', true);
    expect(screen.getByRole('button', { name: 'Не товар' })).toHaveProperty('disabled', true);
  });
});

describe('CodesTable', () => {
  const code = { code: '9001', name: 'Стенд', group: null, firstMonth: '2026-11-01', stock: 2 };

  it('lists the codes the catalog does not know', () => {
    render(<CodesTable onHide={vi.fn()} pending={false} rows={[code]} />);
    expect(screen.getByText('Немає в адмінці')).toBeTruthy();
    expect(screen.getByText('Листопад 2026')).toBeTruthy();
  });

  it('hides a code with «Не потрібен» and waits while saving', () => {
    const onHide = vi.fn();
    const { rerender } = render(<CodesTable onHide={onHide} pending={false} rows={[code]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Не потрібен' }));
    expect(onHide).toHaveBeenCalledWith(code);
    rerender(<CodesTable onHide={onHide} pending rows={[code]} />);
    expect(screen.getByRole('button', { name: 'Не потрібен' })).toHaveProperty('disabled', true);
  });
});
