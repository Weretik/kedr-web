import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DataUploadsLayout } from './data-uploads-layout';
import { LatestUploadLine } from './latest-upload-line';
import { UploadChecks } from './upload-checks';
import { UploadFigures } from './upload-figures';

import type { LatestUpload, UploadCheck, UploadFigure, UploadHrefs } from '@admin/reports/model';

const hrefs: UploadHrefs = {
  matching: '/reports/matching',
  codes: '/reports/matching?list=codes',
  discrepancies: '/reports/stock/discrepancies',
  nameLinks: '/reports/name-links',
};

const latest: LatestUpload = {
  status: 'remarks',
  fileName: 'Sale Kedr 2025.xlsx',
  line: '17 грудня, 21:40 · 2 вкладки · 18 599 рядків',
  details: [
    { label: 'Січень 2025', value: '10 106 рядків' },
    { label: 'Лютий 2025', value: '8 493 рядки' },
  ],
  total: '18 599 рядків · 657 покупців · 1 113 товарів',
  remarks: ['Не звʼязано з довідником: товарів 3, покупців 0.'],
  link: { to: 'nameLinks', label: 'Звʼязати назви' },
};

const figures: UploadFigure[] = [
  {
    label: 'Завантажено',
    value: '24 міс',
    note: 'січень 2025 – грудень 2026',
    tone: 'neutral',
    link: null,
  },
  {
    label: 'Назв без пари',
    value: '53',
    note: 'у 12 місяцях 2025 — не потраплять у прогноз',
    tone: 'bad',
    link: { to: 'matching', label: 'Зіставити' },
  },
];

const checks: UploadCheck[] = [
  {
    tone: 'bad',
    title: '53 назви без пари',
    text: 'У 12 місяцях 2025.',
    link: { to: 'matching', label: 'Зіставити' },
  },
  {
    tone: 'warn',
    title: 'Грудень 2026 неповний',
    text: 'Дозавантажте після 31 грудня.',
    link: null,
  },
];

describe('LatestUploadLine', () => {
  it('shows the newest file in one line and its months only after «Деталі»', () => {
    render(<LatestUploadLine hrefs={hrefs} latest={latest} />);

    expect(screen.getByText('Є зауваження')).toBeTruthy();
    expect(screen.getByText('Sale Kedr 2025.xlsx')).toBeTruthy();
    expect(screen.getByText('17 грудня, 21:40 · 2 вкладки · 18 599 рядків')).toBeTruthy();
    expect(screen.queryByText('Січень 2025')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Деталі ▾' }));
    expect(screen.getByText('Січень 2025')).toBeTruthy();
    expect(screen.getByText('8 493 рядки')).toBeTruthy();
    expect(screen.getByText('18 599 рядків · 657 покупців · 1 113 товарів')).toBeTruthy();
    expect(screen.getByText('Не звʼязано з довідником: товарів 3, покупців 0.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Звʼязати назви →' }).getAttribute('href')).toBe(
      '/reports/name-links',
    );
    expect(screen.getByRole('button', { name: 'Сховати ▴' }).getAttribute('aria-expanded')).toBe(
      'true',
    );
  });

  it('shows a processed file green and a refused file with its reason, without details', () => {
    const { rerender } = render(
      <LatestUploadLine hrefs={hrefs} latest={{ ...latest, status: 'done', remarks: [] }} />,
    );
    expect(screen.getByText('✓ Оброблено')).toBeTruthy();

    rerender(
      <LatestUploadLine
        hrefs={hrefs}
        latest={{
          ...latest,
          status: 'failed',
          line: 'Не знайдено рядок.',
          details: [],
          total: null,
          remarks: [],
        }}
      />,
    );
    expect(screen.getByText('Не завантажено')).toBeTruthy();
    expect(screen.getByText('Не знайдено рядок.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Деталі ▾' })).toBeNull();
  });

  it('says when nothing was uploaded yet', () => {
    render(<LatestUploadLine hrefs={hrefs} latest={null} />);
    expect(screen.getByText('Ще нічого не завантажено.')).toBeTruthy();
  });
});

describe('UploadFigures', () => {
  it('shows the cards with a way out of a problem', () => {
    render(<UploadFigures figures={figures} hrefs={hrefs} />);

    const group = screen.getByRole('group', { name: 'Що завантажено' });
    expect(within(group).getByText('24 міс')).toBeTruthy();
    expect(within(group).getByText('53')).toBeTruthy();
    expect(within(group).getByRole('link', { name: 'Зіставити →' }).getAttribute('href')).toBe(
      '/reports/matching',
    );
  });
});

describe('UploadChecks', () => {
  it('lists only the problems, each with its reason and an optional button', () => {
    render(<UploadChecks checks={checks} hrefs={hrefs} />);

    expect(screen.getByText('Лише те, що потребує дії.')).toBeTruthy();
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(items[0] as HTMLElement).getByText('53 назви без пари')).toBeTruthy();
    expect(
      within(items[0] as HTMLElement)
        .getByRole('link', { name: 'Зіставити →' })
        .getAttribute('href'),
    ).toBe('/reports/matching');
    expect(within(items[1] as HTMLElement).queryByRole('link')).toBeNull();
  });

  it('says there is nothing to check', () => {
    render(<UploadChecks checks={[]} hrefs={hrefs} />);
    expect(screen.getByText('Нічого перевіряти.')).toBeTruthy();
  });
});

describe('DataUploadsLayout', () => {
  const layout = (monthsState: React.ReactNode = null) => (
    <DataUploadsLayout
      chart={<div>графік</div>}
      chartTitle="Оборот по місяцях, $"
      checks={checks}
      figures={figures}
      hrefs={hrefs}
      latest={latest}
      monthsState={monthsState}
      plate="24 місяці · січ 2025 – гру 2026"
      switcher={<button type="button">Продажі</button>}
      table={<div>таблиця</div>}
      upload={<div>картка файлу</div>}
      uploadTitle="Завантажити продажі"
    />
  );

  it('puts the switch and the plate in one panel, then the upload, cards, chart, checks and table', () => {
    render(layout());

    const panel = screen.getByRole('region', { name: 'Налаштування звіту' });
    expect(within(panel).getByRole('button', { name: 'Продажі' })).toBeTruthy();
    expect(within(panel).getByText('24 місяці · січ 2025 – гру 2026')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Завантажити продажі' })).toBeTruthy();
    expect(screen.getByText('Останнє завантаження')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Оборот по місяцях, $' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Що перевірити' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Що завантажилось по місяцях' })).toBeTruthy();
    expect(screen.getByText('Новіші зверху. Червоним — що варто перевірити.')).toBeTruthy();
    expect(screen.getByText('таблиця')).toBeTruthy();
  });

  it('shows the months state instead of the month blocks while they load or fail', () => {
    render(layout(<div>не вдалося</div>));

    expect(screen.getByText('не вдалося')).toBeTruthy();
    expect(screen.getByText('картка файлу')).toBeTruthy();
    expect(screen.queryByText('графік')).toBeNull();
    expect(screen.queryByText('таблиця')).toBeNull();
  });
});
