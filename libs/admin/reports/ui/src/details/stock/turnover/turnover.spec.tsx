import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CoverBarsList } from './cover-bars-list';
import { TurnoverCards } from './turnover-cards';
import { TurnoverTable } from './turnover-table';

import type { StockTurnover } from '@admin/reports/model';

const groups = [
  {
    group: 'KEDR Циліндри GWK',
    products: 12,
    stockDollars: 18_419,
    salesPerMonth: 906,
    coverMonths: 20.3,
    trend: [10, 15, 20.3],
  },
  {
    group: 'KEDR Ручки',
    products: 40,
    stockDollars: 9_000,
    salesPerMonth: 6_000,
    coverMonths: 1.5,
    trend: [1, 1.5],
  },
];
const report: StockTurnover = {
  month: '2026-11-01',
  store: { days: 21, stockDollars: 335_000, salesPerMonth: 465_000 },
  longGroups: { count: 1, dollars: 18_419 },
  groups,
};

describe('TurnoverCards', () => {
  it('names the longest group without the KEDR prefix', () => {
    render(<TurnoverCards report={report} />);
    expect(screen.getByText('Циліндри GWK')).toBeTruthy();
    expect(screen.getByText('1 група')).toBeTruthy();
  });
});

describe('CoverBarsList', () => {
  it('lists the groups with their months of cover', () => {
    render(<CoverBarsList groups={groups} title="На скільки вистачить" />);
    expect(screen.getByText('20,3 міс')).toBeTruthy();
  });
});

describe('TurnoverTable', () => {
  it('gives an action only to the problem groups', () => {
    render(<TurnoverTable groups={groups} trendLabel="січ → лис" />);
    expect(screen.getByText('не закуповувати, розпродавати')).toBeTruthy();
    expect(screen.queryByText('менші партії')).toBeNull();
  });
});
